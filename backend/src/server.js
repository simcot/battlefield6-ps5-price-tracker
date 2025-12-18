import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { errorHandler } from './api/middleware/error-handler.js';
import rateLimiter from './api/middleware/rate-limiter.js';
import healthRouter from './api/routes/health.js';
import pricesRouter from './api/routes/prices.js';
import retailersRouter from './api/routes/retailers.js';
import SchedulerService from './services/scheduler-service.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(rateLimiter());

// Routes
app.use('/api/health', healthRouter);
app.use('/api/prices', pricesRouter);
app.use('/api/retailers', retailersRouter);

// Error handler (must be last)
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
  
  // Start scheduler for automatic scraping
  // Note: Commented out for development - uncomment for production
  // const scheduler = new SchedulerService();
  // scheduler.start();
});

export default app;
