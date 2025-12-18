# Battlefield 6 PS5 Price Checker

A modern, responsive web application for tracking Battlefield 6 PlayStation 5 prices across UK retailers.

## Features

- ✅ Real-time price tracking from 5 UK retailers (Amazon UK, GAME, Argos, Currys, Smyths Toys)
- ✅ Prices displayed in GBP (£) with automatic sorting (lowest to highest)
- ✅ Battlefield-themed UI with military-inspired design
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Automatic price updates every 6 hours
- ✅ Direct links to retailer product pages
- ✅ Error handling for failed scrapers

## Tech Stack

### Backend
- Node.js v20
- Express.js
- SQLite (with WAL mode)
- Puppeteer & Cheerio (web scraping)
- node-cron (scheduled tasks)

### Frontend
- React 18
- Vite
- Tailwind CSS
- Axios

## Setup Instructions

### Prerequisites
- Node.js v20 or higher
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Initialize database:
```bash
npm run init-db
```

5. Start the server:
```bash
npm run dev
```

The API will be available at `http://localhost:3000/api`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/prices/current` - Get current prices
- `GET /api/prices/history?days=30` - Get price history
- `POST /api/prices/scrape` - Manually trigger scraping
- `GET /api/retailers` - Get all retailers
- `GET /api/retailers/active` - Get active retailers

## Development

### Running Both Services

Terminal 1 (Backend):
```bash
cd backend && npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend && npm run dev
```

### Manual Price Scraping

To trigger an immediate price scrape:
```bash
curl -X POST http://localhost:3000/api/prices/scrape
```

## Project Structure

```
scraper/
├── backend/
│   ├── src/
│   │   ├── api/           # Express routes and middleware
│   │   ├── db/            # Database connection and schema
│   │   ├── models/        # Data models
│   │   ├── scrapers/      # Web scrapers for each retailer
│   │   ├── services/      # Business logic
│   │   └── server.js      # Entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── context/       # React Context API
│   │   ├── hooks/         # Custom hooks
│   │   ├── pages/         # Page components
│   │   ├── services/      # API client
│   │   └── styles/        # CSS and Tailwind config
│   └── package.json
│
└── specs/                 # Feature specifications
    └── 001-battlefield-6-price-checker/
        ├── spec.md
        ├── plan.md
        ├── tasks.md
        └── checklists/
```

## Notes

⚠️ **Important**: Web scraping may require updates as retailer websites change. The scrapers are designed with retry logic and error handling, but selectors may need adjustment over time.

⚠️ **Rate Limiting**: The application respects retailer websites by limiting scrape frequency to every 6 hours and using polite user agents.

## Future Enhancements

- Price history charts (P3 feature)
- Email/push notifications for price drops
- User accounts and favorites
- Additional retailers
- Price predictions using ML

## License

ISC
