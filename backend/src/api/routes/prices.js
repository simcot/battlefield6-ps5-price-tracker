import express from 'express';
import PriceService from '../../services/price-service.js';
import ScraperService from '../../services/scraper-service.js';
import { AppError } from '../middleware/error-handler.js';

const router = express.Router();
const priceService = new PriceService();
const scraperService = new ScraperService();

/**
 * GET /api/prices/current
 * Get current prices for Battlefield 6 PS5
 */
router.get('/current', async (req, res, next) => {
  try {
    const data = await priceService.getCurrentPrices();
    
    if (data.totalRetailers < 3) {
      return res.json({
        ...data,
        warning: `Only ${data.totalRetailers} retailers have valid data. Please check back later or contact support for alternative retailers.`
      });
    }
    
    res.json(data);
  } catch (error) {
    next(new AppError(error.message, 500));
  }
});

/**
 * GET /api/prices/history?days=30
 * Get price history
 */
router.get('/history', async (req, res, next) => {
  try {
    const days = parseInt(req.query.days) || 30;
    
    if (days < 1 || days > 90) {
      return next(new AppError('Days must be between 1 and 90', 400));
    }
    
    const data = await priceService.getPriceHistory(1, days);
    res.json(data);
  } catch (error) {
    next(new AppError(error.message, 500));
  }
});

/**
 * POST /api/prices/scrape
 * Manually trigger scraping (for testing)
 */
router.post('/scrape', async (req, res, next) => {
  try {
    const results = await scraperService.scrapeAll();
    res.json({
      message: 'Scraping completed',
      results
    });
  } catch (error) {
    next(new AppError(error.message, 500));
  }
});

export default router;
