import { run, get, all } from '../db/connection.js';

class Retailer {
  static async findById(id) {
    return await get('SELECT * FROM retailers WHERE id = ?', [id]);
  }
  
  static async findByName(name) {
    return await get('SELECT * FROM retailers WHERE name = ?', [name]);
  }
  
  static async findAll() {
    return await all('SELECT * FROM retailers ORDER BY name');
  }
  
  static async findActive() {
    return await all('SELECT * FROM retailers WHERE scraper_status = ?', ['active']);
  }
  
  static async create(name, logoUrl, baseUrl, productUrl) {
    const result = await run(
      'INSERT INTO retailers (name, logo_url, base_url, product_url) VALUES (?, ?, ?, ?)',
      [name, logoUrl, baseUrl, productUrl]
    );
    return result.id;
  }
  
  static async updateScraperStatus(id, status, success = false) {
    const successField = success ? ', last_scrape_success = CURRENT_TIMESTAMP' : '';
    return await run(
      `UPDATE retailers SET scraper_status = ?, last_scrape_attempt = CURRENT_TIMESTAMP${successField} WHERE id = ?`,
      [status, id]
    );
  }
  
  static async markScrapeFailed(id) {
    return await run(
      'UPDATE retailers SET last_scrape_attempt = CURRENT_TIMESTAMP WHERE id = ?',
      [id]
    );
  }
  
  static async markScrapeSuccess(id) {
    return await run(
      'UPDATE retailers SET last_scrape_success = CURRENT_TIMESTAMP, last_scrape_attempt = CURRENT_TIMESTAMP WHERE id = ?',
      [id]
    );
  }
}

export default Retailer;
