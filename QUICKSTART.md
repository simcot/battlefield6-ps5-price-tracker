# Quick Start Guide

## Prerequisites
- Node.js v20+
- npm or yarn

## Installation & Setup

### 1. Clone and Navigate
```bash
cd /Users/simon/battlefield-scraper/scraper
```

### 2. Backend Setup
```bash
cd backend

# Install dependencies (already done)
npm install

# Initialize database (already done)
npm run init-db

# Start server
node src/server.js
```

Backend will run on: **http://localhost:3000**

### 3. Frontend Setup
```bash
cd frontend

# Install dependencies (already done)
npm install

# Start development server
npm run dev
```

Frontend will run on: **http://localhost:5173**

## Testing the Application

### 1. Access the Website
Open your browser to: **http://localhost:5173**

You should see:
- ✅ Battlefield-themed header with orange branding
- ✅ "Battlefield 6 PlayStation 5 Price Tracker" title
- ✅ Warning message: "Only 0 retailers have valid data..."

### 2. Trigger Price Scraping
```bash
curl -X POST http://localhost:3000/api/prices/scrape
```

**Note**: Real scraping requires internet access to retailer websites. Scrapers may need selector adjustments based on current website structures.

### 3. View Prices
Refresh the browser to see price cards populate with data from successful scrapers.

## API Endpoints

- **GET** `/api/health` - Health check
- **GET** `/api/prices/current` - Get current prices (sorted lowest to highest)
- **GET** `/api/prices/history?days=30` - Get price history
- **POST** `/api/prices/scrape` - Manually trigger scraping
- **GET** `/api/retailers` - List all retailers
- **GET** `/api/retailers/active` - List active retailers only

## Features Implemented

✅ **Backend**
- SQLite database with WAL mode
- 5 UK retailer scrapers (Amazon UK, GAME, Argos, Currys, Smyths Toys)
- Scheduled scraping every 6 hours (disabled in development)
- Price sorting (lowest to highest)
- Error handling and retry logic
- Rate limiting
- CORS support

✅ **Frontend**
- Battlefield-themed UI (military greens, oranges, tactical fonts)
- Responsive design (320px - 2560px)
- Price cards with retailer info, price, availability
- "View Deal" buttons opening retailer pages in new tabs
- Loading states
- Error messages
- Warning for insufficient data
- Real-time price updates

## File Structure

```
scraper/
├── backend/
│   ├── src/
│   │   ├── api/          # Routes and middleware
│   │   ├── db/           # Database setup
│   │   ├── models/       # Data models
│   │   ├── scrapers/     # Retailer scrapers
│   │   ├── services/     # Business logic
│   │   └── server.js     # Entry point
│   ├── data/             # SQLite database
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── context/      # State management
│   │   ├── hooks/        # Custom hooks
│   │   ├── pages/        # Page components
│   │   ├── services/     # API client
│   │   └── styles/       # CSS
│   └── package.json
│
├── specs/                # Documentation
│   └── 001-battlefield-6-price-checker/
│       ├── spec.md
│       ├── plan.md
│       ├── tasks.md
│       └── checklists/
│
├── README.md
├── IMPLEMENTATION_SUMMARY.md
└── verify.sh
```

## Troubleshooting

### Backend won't start
```bash
cd backend
rm -rf node_modules
npm install
node src/server.js
```

### Frontend won't start
```bash
cd frontend
rm -rf node_modules
npm install
npm run dev
```

### Database issues
```bash
cd backend
rm -rf data/
npm run init-db
```

### Port conflicts
Edit `backend/.env` and `frontend/.env` to change ports.

## Next Steps

1. **Test scrapers** against real retailer websites
2. **Adjust selectors** in `backend/src/scrapers/*.js` as needed
3. **Enable scheduler** in `backend/src/server.js` for automatic scraping
4. **Add price history chart** (P3 feature, optional)
5. **Deploy** to production hosting
6. **Monitor** scraper health and update selectors when sites change

## Support

- Check `backend/server.log` for backend errors
- Check browser console for frontend errors
- Run `./verify.sh` to check system health
- Review [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) for details

---

**Status**: ✅ MVP Complete and Ready for Testing

Backend: http://localhost:3000/api  
Frontend: http://localhost:5173
