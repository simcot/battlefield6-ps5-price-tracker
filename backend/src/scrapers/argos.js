import BaseScraper from './base-scraper.js';
import * as cheerio from 'cheerio';

class ArgosScraper extends BaseScraper {
  constructor() {
    super(
      'Argos',
      'https://www.argos.co.uk/search/battlefield-6-ps5/',
      {
        price: '[data-test="component-product-price"]',
        availability: '[data-test="component-product-availability"]',
        product: '[data-test="component-product-card"]'
      },
      true // Use Puppeteer for dynamic content
    );
  }

  async parse(html) {
    const $ = cheerio.load(html);
    
    let price = null;
    let availability = 'Out of Stock';
    let productUrl = this.url;
    
    $(this.selectors.product).each((i, elem) => {
      const titleText = $(elem).find('[data-test="component-product-title"]').text().toLowerCase();
      
      if (titleText.includes('battlefield') && titleText.includes('ps5')) {
        const priceText = $(elem).find(this.selectors.price).text();
        const availText = $(elem).find(this.selectors.availability).text();
        const link = $(elem).find('a').attr('href');
        
        try {
          price = this.extractPrice(priceText);
          availability = this.parseAvailability(availText);
          productUrl = link ? `https://www.argos.co.uk${link}` : this.url;
          return false;
        } catch (e) {
          // Continue
        }
      }
    });
    
    if (!price) {
      throw new Error('Could not find Battlefield 6 PS5 product');
    }
    
    return { price, availability, productUrl };
  }
}

export default ArgosScraper;
