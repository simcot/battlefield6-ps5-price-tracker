import axios from 'axios';
import * as cheerio from 'cheerio';
import puppeteer from 'puppeteer';

class BaseScraper {
  constructor(name, url, selectors, usePuppeteer = false) {
    this.name = name;
    this.url = url;
    this.selectors = selectors;
    this.usePuppeteer = usePuppeteer;
    this.maxRetries = 3;
    this.retryDelay = 2000;
  }

  /**
   * Main scrape method - can be overridden by child classes
   */
  async scrape() {
    let lastError = null;
    
    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        console.log(`[${this.name}] Scraping attempt ${attempt}/${this.maxRetries}...`);
        
        const html = this.usePuppeteer 
          ? await this.fetchWithPuppeteer()
          : await this.fetchWithAxios();
        
        const data = await this.parse(html);
        
        if (!this.validate(data)) {
          throw new Error('Invalid data extracted');
        }
        
        console.log(`[${this.name}] ✓ Successfully scraped price: £${data.price}`);
        return data;
        
      } catch (error) {
        lastError = error;
        console.error(`[${this.name}] ✗ Attempt ${attempt} failed:`, error.message);
        
        if (attempt < this.maxRetries) {
          const delay = this.retryDelay * attempt;
          console.log(`[${this.name}] Waiting ${delay}ms before retry...`);
          await this.sleep(delay);
        }
      }
    }
    
    throw new Error(`Failed after ${this.maxRetries} attempts: ${lastError.message}`);
  }

  /**
   * Fetch HTML using Axios (for static pages)
   */
  async fetchWithAxios() {
    const response = await axios.get(this.url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-GB,en;q=0.9'
      },
      timeout: 10000
    });
    
    return response.data;
  }

  /**
   * Fetch HTML using Puppeteer (for JavaScript-rendered pages)
   */
  async fetchWithPuppeteer() {
    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    
    try {
      const page = await browser.newPage();
      await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
      
      await page.goto(this.url, {
        waitUntil: 'networkidle2',
        timeout: 30000
      });
      
      // Wait a bit for any lazy-loaded content
      await this.sleep(2000);
      
      const html = await page.content();
      return html;
    } finally {
      await browser.close();
    }
  }

  /**
   * Parse HTML and extract price data
   * Should be overridden by child classes for specific parsing logic
   */
  async parse(html) {
    const $ = cheerio.load(html);
    
    // Default parsing logic - child classes should override this
    const priceText = $(this.selectors.price).first().text().trim();
    const availabilityText = $(this.selectors.availability).first().text().trim();
    
    const price = this.extractPrice(priceText);
    const availability = this.parseAvailability(availabilityText);
    
    return {
      price,
      availability,
      productUrl: this.url
    };
  }

  /**
   * Extract numeric price from text
   */
  extractPrice(text) {
    // Remove currency symbols and convert to number
    const cleaned = text.replace(/[£$€,\s]/g, '');
    const match = cleaned.match(/(\d+\.?\d*)/);
    
    if (!match) {
      throw new Error(`Could not extract price from: ${text}`);
    }
    
    const price = parseFloat(match[1]);
    
    if (isNaN(price) || price <= 0) {
      throw new Error(`Invalid price value: ${price}`);
    }
    
    return price;
  }

  /**
   * Parse availability status from text
   */
  parseAvailability(text) {
    const lower = text.toLowerCase();
    
    if (lower.includes('in stock') || lower.includes('available')) {
      return 'In Stock';
    } else if (lower.includes('out of stock') || lower.includes('unavailable')) {
      return 'Out of Stock';
    } else if (lower.includes('limited') || lower.includes('low stock')) {
      return 'Limited Stock';
    }
    
    // Default to checking if we can find stock
    return 'In Stock';
  }

  /**
   * Validate scraped data
   */
  validate(data) {
    if (!data || typeof data !== 'object') {
      console.error('Invalid data structure');
      return false;
    }
    
    if (typeof data.price !== 'number' || data.price <= 0 || data.price > 200) {
      console.error(`Invalid price: ${data.price}`);
      return false;
    }
    
    if (!data.availability || typeof data.availability !== 'string') {
      console.error(`Invalid availability: ${data.availability}`);
      return false;
    }
    
    if (!data.productUrl || typeof data.productUrl !== 'string') {
      console.error(`Invalid product URL: ${data.productUrl}`);
      return false;
    }
    
    return true;
  }

  /**
   * Sleep utility
   */
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export default BaseScraper;
