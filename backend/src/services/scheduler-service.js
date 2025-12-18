import cron from 'node-cron';
import ScraperService from './scraper-service.js';

class SchedulerService {
  constructor() {
    this.scraperService = new ScraperService();
    this.job = null;
  }

  /**
   * Start scheduled scraping every 6 hours
   */
  start() {
    // Cron format: 0 */6 * * * = every 6 hours
    this.job = cron.schedule('0 */6 * * *', async () => {
      console.log('Running scheduled price scraping...');
      try {
        await this.scraperService.scrapeAll();
      } catch (error) {
        console.error('Scheduled scraping failed:', error);
      }
    });

    console.log('Scheduler started: Scraping every 6 hours');
    
    // Run initial scrape
    this.runImmediately();
  }

  /**
   * Run scraping immediately
   */
  async runImmediately() {
    console.log('Running immediate price scraping...');
    try {
      await this.scraperService.scrapeAll();
    } catch (error) {
      console.error('Immediate scraping failed:', error);
    }
  }

  /**
   * Stop scheduled scraping
   */
  stop() {
    if (this.job) {
      this.job.stop();
      console.log('Scheduler stopped');
    }
  }
}

export default SchedulerService;
