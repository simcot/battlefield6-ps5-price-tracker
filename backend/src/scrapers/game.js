import BaseScraper from './base-scraper.js';
import * as cheerio from 'cheerio';

class GAMEScraper extends BaseScraper {
  constructor() {
    super(
      'GAME',
      'https://www.game.co.uk/en/search/?q=battlefield+6+ps5&cm_sp=Search-_-NavBar-_-battlefield+6+ps5',
      {
        price: '.price, .productPrice',
        availability: '.availability, .productAvailability',
        product: '.productListItem'
      },
      false // Use Axios
    );
  }

  async parse(html) {
    const $ = cheerio.load(html);
    
    // Find Battlefield 6 PS5 product
    let price = null;
    let availability = 'Out of Stock';
    let productUrl = this.url;
    
    $(this.selectors.product).each((i, elem) => {
      const titleText = $(elem).find('.productTitle, h3, h2').text().toLowerCase();
      
      if (titleText.includes('battlefield') && titleText.includes('ps5')) {
        const priceText = $(elem).find(this.selectors.price).text();
        const availText = $(elem).find(this.selectors.availability).text();
        const link = $(elem).find('a').attr('href');
        
        try {
          price = this.extractPrice(priceText);
          availability = this.parseAvailability(availText);
          productUrl = link ? `https://www.game.co.uk${link}` : this.url;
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

export default GAMEScraper;
