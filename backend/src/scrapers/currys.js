import BaseScraper from './base-scraper.js';
import * as cheerio from 'cheerio';

class CurrysScraper extends BaseScraper {
  constructor() {
    super(
      'Currys',
      'https://www.currys.co.uk/search?q=battlefield+6+ps5',
      {
        price: '.price, [data-component="Price"]',
        availability: '.stock-status, [data-component="StockStatus"]',
        product: '.product-card, [data-component="ProductCard"]'
      },
      true // Use Puppeteer
    );
  }

  async parse(html) {
    const $ = cheerio.load(html);
    
    let price = null;
    let availability = 'Out of Stock';
    let productUrl = this.url;
    
    $(this.selectors.product).each((i, elem) => {
      const titleText = $(elem).find('h3, h2, [data-component="ProductTitle"]').text().toLowerCase();
      
      if (titleText.includes('battlefield') && titleText.includes('ps5')) {
        const priceText = $(elem).find(this.selectors.price).text();
        const availText = $(elem).find(this.selectors.availability).text();
        const link = $(elem).find('a').attr('href');
        
        try {
          price = this.extractPrice(priceText);
          availability = this.parseAvailability(availText);
          productUrl = link ? `https://www.currys.co.uk${link}` : this.url;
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

export default CurrysScraper;
