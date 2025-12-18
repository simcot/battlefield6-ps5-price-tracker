import { run, get, all } from '../db/connection.js';

class Price {
  static async create(productId, retailerId, priceGbp, availability, productUrl) {
    const result = await run(
      'INSERT INTO prices (product_id, retailer_id, price_gbp, availability, product_url) VALUES (?, ?, ?, ?, ?)',
      [productId, retailerId, priceGbp, availability, productUrl]
    );
    return result.id;
  }
  
  static async getCurrentPrices(productId) {
    const query = `
      SELECT 
        p.id,
        p.price_gbp,
        p.availability,
        p.product_url,
        p.scraped_at,
        r.id as retailer_id,
        r.name as retailer_name,
        r.logo_url as retailer_logo
      FROM (
        SELECT retailer_id, MAX(scraped_at) as max_date
        FROM prices
        WHERE product_id = ?
        GROUP BY retailer_id
      ) latest
      JOIN prices p ON p.retailer_id = latest.retailer_id 
        AND p.scraped_at = latest.max_date
        AND p.product_id = ?
      JOIN retailers r ON r.id = p.retailer_id
      WHERE r.scraper_status = 'active'
      ORDER BY p.price_gbp ASC
    `;
    
    return await all(query, [productId, productId]);
  }
  
  static async getHistoryByRetailer(productId, retailerId, days = 30) {
    const query = `
      SELECT 
        price_gbp,
        availability,
        DATE(scraped_at) as date,
        scraped_at
      FROM prices
      WHERE product_id = ? 
        AND retailer_id = ?
        AND scraped_at >= datetime('now', '-' || ? || ' days')
      ORDER BY scraped_at ASC
    `;
    
    return await all(query, [productId, retailerId, days]);
  }
  
  static async getHistory(productId, days = 30) {
    const query = `
      SELECT 
        p.price_gbp,
        p.availability,
        DATE(p.scraped_at) as date,
        p.scraped_at,
        r.name as retailer_name,
        r.id as retailer_id
      FROM prices p
      JOIN retailers r ON r.id = p.retailer_id
      WHERE p.product_id = ? 
        AND p.scraped_at >= datetime('now', '-' || ? || ' days')
        AND r.scraper_status = 'active'
      ORDER BY p.scraped_at ASC
    `;
    
    return await all(query, [productId, days]);
  }
  
  static async getLatestPriceForRetailer(productId, retailerId) {
    const query = `
      SELECT * FROM prices
      WHERE product_id = ? AND retailer_id = ?
      ORDER BY scraped_at DESC
      LIMIT 1
    `;
    
    return await get(query, [productId, retailerId]);
  }
}

export default Price;
