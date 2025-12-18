import Price from '../models/price.js';
import Product from '../models/product.js';
import Retailer from '../models/retailer.js';

class PriceService {
  /**
   * Get current prices for a product
   */
  async getCurrentPrices(productId = 1) {
    const [product, prices] = await Promise.all([
      Product.findById(productId),
      Price.getCurrentPrices(productId)
    ]);

    if (!product) {
      throw new Error('Product not found');
    }

    // Filter out any invalid prices and sort by price
    const validPrices = prices
      .filter(p => p.price_gbp > 0 && p.price_gbp < 200)
      .sort((a, b) => a.price_gbp - b.price_gbp);

    // Find last refresh time
    const lastRefresh = validPrices.length > 0 
      ? validPrices[0].scraped_at 
      : null;

    return {
      product: {
        name: product.name,
        platform: product.platform,
        imageUrl: product.image_url
      },
      prices: validPrices.map(p => ({
        retailer: {
          id: p.retailer_id,
          name: p.retailer_name,
          logoUrl: p.retailer_logo
        },
        price: {
          amount: parseFloat(p.price_gbp),
          currency: 'GBP'
        },
        availability: p.availability,
        productUrl: p.product_url,
        lastUpdated: p.scraped_at
      })),
      lastRefresh,
      totalRetailers: validPrices.length
    };
  }

  /**
   * Get price history
   */
  async getPriceHistory(productId = 1, days = 30) {
    const history = await Price.getHistory(productId, days);
    
    // Group by retailer
    const grouped = {};
    
    history.forEach(item => {
      if (!grouped[item.retailer_name]) {
        grouped[item.retailer_name] = {
          name: item.retailer_name,
          retailerId: item.retailer_id,
          dataPoints: []
        };
      }
      
      grouped[item.retailer_name].dataPoints.push({
        date: item.date,
        price: parseFloat(item.price_gbp),
        availability: item.availability
      });
    });

    return {
      retailers: Object.values(grouped)
    };
  }

  /**
   * Check if prices are stale (older than 24 hours)
   */
  async checkPriceAge(productId = 1) {
    const prices = await Price.getCurrentPrices(productId);
    
    if (prices.length === 0) {
      return { stale: true, age: null };
    }

    const latestUpdate = new Date(prices[0].scraped_at);
    const now = new Date();
    const ageInHours = (now - latestUpdate) / (1000 * 60 * 60);

    return {
      stale: ageInHours > 24,
      age: ageInHours,
      lastUpdate: latestUpdate
    };
  }
}

export default PriceService;
