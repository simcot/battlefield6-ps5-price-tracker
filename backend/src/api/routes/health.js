import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Battlefield 6 PS5 Price Checker API',
    timestamp: new Date().toISOString()
  });
});

export default router;
