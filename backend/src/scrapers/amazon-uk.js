import BaseScraper from './base-scraper.js';
import * as cheerio from 'cheerio';

class AmazonUKScraper extends BaseScraper {
  constructor() {
    super(
      'Amazon UK',
      'https://www.amazon.co.uk/s?k=battlefield+6+ps5',
      {
        price: '.a-price-whole, .a-price .a-offscreen',
        availability: '.a-size-medium',
        product: '[data-component-type="s-search-result"]',
        title: 'h2 a span'
      },
      true // use Puppeteer
    );
  }

  async parse(html) {
    const $ = cheerio.load(html);
    
    // Find the first product that matches Battlefield 6 PS5
    let price = null;
    let availability = 'Out of Stock';
    let productUrl = this.url;
    
    $(this.selectors.product).each((i, elem) => {
      const titleText = $(elem).find(this.selectors.title).text().toLowerCase();
      
      if (titleText.includes('battlefield') && titleText.includes('ps5')) {
        const priceText = $(elem).find(this.selectors.price).first().text();
        const availText = $(elem).find(this.selectors.availability).text();
        const link = $(elem).find('h2 a').attr('href');
        
        try {
          price = this.extractPrice(priceText);
          availability = this.parseAvailability(availText);
          productUrl = link ? `https://www.amazon.co.uk${link}` : this.url;
          return false; // Break loop
        } catch (e) {
          // Continue to next product
        }
      }
    });
    
    if (!price) {
      throw new Error('Could not find Battlefield 6 PS5 product');
    }
    
    return { price, availability, productUrl };
  }
}

export default AmazonUKScraper;
