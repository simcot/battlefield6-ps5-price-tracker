import express from 'express';
import Retailer from '../../models/retailer.js';
import { AppError } from '../middleware/error-handler.js';

const router = express.Router();

/**
 * GET /api/retailers
 * Get all retailers
 */
router.get('/', async (req, res, next) => {
  try {
    const retailers = await Retailer.findAll();
    res.json({ retailers });
  } catch (error) {
    next(new AppError(error.message, 500));
  }
});

/**
 * GET /api/retailers/active
 * Get active retailers only
 */
router.get('/active', async (req, res, next) => {
  try {
    const retailers = await Retailer.findActive();
    res.json({ retailers });
  } catch (error) {
    next(new AppError(error.message, 500));
  }
});

export default router;
