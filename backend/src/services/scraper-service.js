import AmazonUKScraper from '../scrapers/amazon-uk.js';
import GAMEScraper from '../scrapers/game.js';
import ArgosScraper from '../scrapers/argos.js';
import CurrysScraper from '../scrapers/currys.js';
import SmythsScraper from '../scrapers/smyths.js';
import Retailer from '../models/retailer.js';
import Price from '../models/price.js';

class ScraperService {
  constructor() {
    this.scrapers = {
      'Amazon UK': new AmazonUKScraper(),
      'GAME': new GAMEScraper(),
      'Argos': new ArgosScraper(),
      'Currys': new CurrysScraper(),
      'Smyths Toys': new SmythsScraper()
    };
  }

  /**
   * Scrape all retailers and save to database
   */
  async scrapeAll(productId = 1) {
    console.log('Starting scraping for all retailers...');
    const results = {
      successful: [],
      failed: []
    };

    for (const [name, scraper] of Object.entries(this.scrapers)) {
      try {
        const retailer = await Retailer.findByName(name);
        
        if (!retailer) {
          console.error(`Retailer ${name} not found in database`);
          results.failed.push({ name, error: 'Not found in database' });
          continue;
        }

        await Retailer.markScrapeFailed(retailer.id);
        
        const data = await scraper.scrape();
        
        // Save price to database
        await Price.create(
          productId,
          retailer.id,
          data.price,
          data.availability,
          data.productUrl
        );
        
        await Retailer.markScrapeSuccess(retailer.id);
        
        results.successful.push({
          name,
          price: data.price,
          availability: data.availability
        });
        
        console.log(`✓ ${name}: £${data.price} - ${data.availability}`);
        
      } catch (error) {
        console.error(`✗ ${name}: ${error.message}`);
        results.failed.push({
          name,
          error: error.message
        });
      }
    }

    console.log(`\nScraping complete: ${results.successful.length} successful, ${results.failed.length} failed`);
    return results;
  }

  /**
   * Scrape a single retailer
   */
  async scrapeRetailer(retailerName, productId = 1) {
    const scraper = this.scrapers[retailerName];
    
    if (!scraper) {
      throw new Error(`Scraper for ${retailerName} not found`);
    }

    const retailer = await Retailer.findByName(retailerName);
    
    if (!retailer) {
      throw new Error(`Retailer ${retailerName} not found in database`);
    }

    await Retailer.markScrapeFailed(retailer.id);
    
    const data = await scraper.scrape();
    
    await Price.create(
      productId,
      retailer.id,
      data.price,
      data.availability,
      data.productUrl
    );
    
    await Retailer.markScrapeSuccess(retailer.id);
    
    return data;
  }
}

export default ScraperService;
