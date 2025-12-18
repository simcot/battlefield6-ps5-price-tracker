import BaseScraper from './base-scraper.js';
import * as cheerio from 'cheerio';

class SmythsScraper extends BaseScraper {
  constructor() {
    super(
      'Smyths Toys',
      'https://www.smythstoys.com/uk/en-gb/search/?text=battlefield+6+ps5',
      {
        price: '.price, .product-price',
        availability: '.stock, .availability',
        product: '.product-item, .product-card'
      },
      false // Use Axios
    );
  }

  async parse(html) {
    const $ = cheerio.load(html);
    
    let price = null;
    let availability = 'Out of Stock';
    let productUrl = this.url;
    
    $(this.selectors.product).each((i, elem) => {
      const titleText = $(elem).find('.product-name, h3, h2').text().toLowerCase();
      
      if (titleText.includes('battlefield') && titleText.includes('ps5')) {
        const priceText = $(elem).find(this.selectors.price).text();
        const availText = $(elem).find(this.selectors.availability).text();
        const link = $(elem).find('a').attr('href');
        
        try {
          price = this.extractPrice(priceText);
          availability = this.parseAvailability(availText);
          productUrl = link ? `https://www.smythstoys.com${link}` : this.url;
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

export default SmythsScraper;
