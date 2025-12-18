# Implementation Plan: Battlefield 6 PS5 Price Checker Website

**Branch**: `001-battlefield-6-price-checker` | **Date**: 2025-12-14 | **Spec**: [battlefield-6-price-checker.md](battlefield-6-price-checker.md)
**Input**: Feature specification from `.specify/specs/battlefield-6-price-checker.md`

## Summary

Build a modern, responsive price comparison website for Battlefield 6 PS5 that scrapes prices from 5 UK retailers (Amazon UK, GAME, Argos, Currys, Smyths Toys), displays them in GBP with Battlefield branding, and provides users with direct links to purchase. The system will use Node.js with Express for the backend API, React for the frontend, and SQLite for lightweight data persistence. Price data refreshes every 6 hours via scheduled scraping jobs.

## Technical Context

**Language/Version**: Node.js v20 LTS, JavaScript/TypeScript  
**Primary Dependencies**: 
- Backend: Express.js, Puppeteer/Cheerio (web scraping), node-cron (scheduling)
- Frontend: React 18, Vite (build tool), Chart.js (price history), Axios (API calls)
- Styling: Tailwind CSS (responsive design with Battlefield theme)

**Storage**: SQLite (lightweight, serverless, perfect for single-product price tracking with low complexity)  
**Testing**: Jest (unit tests), Playwright (E2E tests), React Testing Library  
**Target Platform**: Web application (desktop, tablet, mobile browsers)  
**Project Type**: Web application (frontend + backend)  
**Performance Goals**: 
- Page load < 2 seconds
- API response < 500ms
- Lighthouse Performance score 90+

**Constraints**: 
- Must handle scraper failures gracefully
- Must respect retailer rate limits (6-hour refresh interval)
- Must be mobile-responsive (320px minimum width)
- Must work on 3G connections

**Scale/Scope**: 
- Single product (Battlefield 6 PS5)
- 5 retailers
- ~50-100 concurrent users expected
- 30 days price history retention

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

✅ **Component-Based Architecture**: React components will be modular and reusable (PriceCard, RetailerList, PriceHistory, etc.)

✅ **API-First Development**: Backend API endpoints designed before frontend implementation with clear contracts

✅ **Responsive Design (NON-NEGOTIABLE)**: Tailwind CSS mobile-first approach with defined breakpoints (320px, 768px, 1024px)

✅ **State Management**: React Context API for global state (price data, loading states, errors) - lightweight and sufficient for this scope

✅ **Security First**: Input validation on scrapers, no sensitive data in client, rate limiting on API endpoints

## Project Structure

### Documentation (this feature)

```text
.specify/specs/
├── battlefield-6-price-checker.md      # Feature specification
├── battlefield-6-price-checker-plan.md # This file
└── battlefield-6-price-checker-tasks.md # To be created with /tasks command

.specify/checklists/
└── battlefield-6-price-checker-acceptance.md # Acceptance checklist
```

### Source Code (repository root)

```text
battlefield-scraper/
├── backend/
│   ├── src/
│   │   ├── scrapers/           # Web scraping modules
│   │   │   ├── base-scraper.js
│   │   │   ├── amazon-uk.js
│   │   │   ├── game.js
│   │   │   ├── argos.js
│   │   │   ├── currys.js
│   │   │   └── smyths.js
│   │   ├── models/             # Data models
│   │   │   ├── price.js
│   │   │   ├── retailer.js
│   │   │   └── product.js
│   │   ├── services/           # Business logic
│   │   │   ├── scraper-service.js
│   │   │   ├── price-service.js
│   │   │   └── scheduler-service.js
│   │   ├── api/                # Express routes
│   │   │   ├── routes/
│   │   │   │   ├── prices.js
│   │   │   │   ├── retailers.js
│   │   │   │   └── health.js
│   │   │   └── middleware/
│   │   │       ├── error-handler.js
│   │   │       └── rate-limiter.js
│   │   ├── db/                 # Database
│   │   │   ├── schema.sql
│   │   │   └── connection.js
│   │   ├── config/             # Configuration
│   │   │   └── retailers.js
│   │   └── server.js           # Express app entry
│   ├── tests/
│   │   ├── unit/
│   │   │   ├── scrapers/
│   │   │   └── services/
│   │   └── integration/
│   │       └── api/
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── common/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   ├── Loading.jsx
│   │   │   │   └── ErrorMessage.jsx
│   │   │   ├── price/
│   │   │   │   ├── PriceCard.jsx
│   │   │   │   ├── RetailerList.jsx
│   │   │   │   └── PriceComparison.jsx
│   │   │   ├── history/
│   │   │   │   └── PriceHistoryChart.jsx
│   │   │   └── layout/
│   │   │       ├── Header.jsx
│   │   │       └── Footer.jsx
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   ├── services/
│   │   │   └── api.js          # API client
│   │   ├── context/
│   │   │   └── PriceContext.jsx
│   │   ├── hooks/
│   │   │   └── usePrices.js
│   │   ├── assets/
│   │   │   ├── images/
│   │   │   └── retailer-logos/
│   │   ├── styles/
│   │   │   └── battlefield-theme.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── tests/
│   │   ├── unit/
│   │   └── e2e/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── shared/                      # Shared types/constants
│   └── types.js
│
└── README.md
```

**Structure Decision**: Web application architecture with separate backend and frontend directories. This separation allows independent deployment, clear API boundaries, and follows the constitution's API-first principle. SQLite chosen for its simplicity (no separate DB server required), zero-config setup, and sufficient performance for single-product tracking with low traffic.

## Technology Rationale

### Database Choice: SQLite

**Why SQLite over alternatives:**
- **vs PostgreSQL/MySQL**: No need for separate database server - SQLite is serverless and embedded
- **vs MongoDB**: Structured price data fits relational model better; SQLite has better query performance for time-series data
- **vs In-Memory/JSON files**: SQLite provides ACID compliance, efficient indexing for date ranges, and handles concurrent reads well
- **Perfect for this use case**: Single product, predictable schema, <10K records per year, simple queries

### Web Scraping: Puppeteer + Cheerio

- **Puppeteer**: For JavaScript-heavy sites (Amazon UK, dynamic pricing)
- **Cheerio**: For static HTML sites (faster, lower resource usage)
- **Fallback strategy**: Attempt Cheerio first, fall back to Puppeteer if needed

### Frontend: React + Vite + Tailwind

- **React**: Component-based architecture (constitutional requirement)
- **Vite**: Fast dev server, optimized production builds
- **Tailwind CSS**: Rapid responsive development, easy custom theming for Battlefield brand

## Phase 0: Research & Discovery

### Retailer Scraping Research

**For each retailer (Amazon UK, GAME, Argos, Currys, Smyths Toys):**

1. **URL Discovery**
   - Find direct product URL for Battlefield 6 PS5
   - Test if URL is stable or requires search
   - Document any regional redirects

2. **Page Structure Analysis**
   - Identify price element selectors (CSS/XPath)
   - Identify availability indicators
   - Check if JavaScript rendering required
   - Test robot.txt and scraping policies

3. **Anti-Scraping Measures**
   - Check for CAPTCHA, rate limiting
   - Test User-Agent requirements
   - Document request headers needed
   - Identify any API endpoints (preferred over scraping)

4. **Data Validation**
   - Test price format variations (£59.99 vs £59 vs 59.99)
   - Test availability status text variations
   - Document edge cases (pre-order, bundle pricing)

**Deliverable**: `research.md` with scraping strategies for each retailer

### Technical Research

1. **Battlefield Brand Assets**
   - Source official color palette (military greens, blacks, oranges)
   - Find typography guidelines or similar military fonts
   - Locate PS5 + Battlefield 6 cover art (high-res)

2. **Hosting Options**
   - Evaluate: Vercel (frontend), Render/Railway (backend), or single VPS
   - Consider SQLite file storage on backend host

3. **Rate Limiting Strategy**
   - Design 6-hour refresh schedule
   - Plan staggered scraper execution (avoid simultaneous requests)

**Deliverable**: `research.md` updated with findings and decisions

## Phase 1: Architecture & Contracts

### Data Model Design

**Database Schema:**

```sql
-- Products table
CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  platform TEXT NOT NULL,
  image_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Retailers table
CREATE TABLE retailers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  logo_url TEXT,
  base_url TEXT,
  scraper_status TEXT DEFAULT 'active',
  last_scrape_success DATETIME,
  last_scrape_attempt DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Prices table
CREATE TABLE prices (
  id INTEGER PRIMARY KEY,
  product_id INTEGER NOT NULL,
  retailer_id INTEGER NOT NULL,
  price_gbp DECIMAL(10,2) NOT NULL,
  availability TEXT NOT NULL,
  product_url TEXT NOT NULL,
  scraped_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id),
  FOREIGN KEY (retailer_id) REFERENCES retailers(id)
);

-- Indexes for performance
CREATE INDEX idx_prices_product_retailer ON prices(product_id, retailer_id);
CREATE INDEX idx_prices_scraped_at ON prices(scraped_at);
```

**Deliverable**: `data-model.md` with complete schema and relationships

### API Contract Design

**Endpoints:**

```
GET /api/prices/current
Response: {
  product: { name, platform, imageUrl },
  prices: [
    {
      retailer: { name, logoUrl },
      price: { amount: 59.99, currency: "GBP" },
      availability: "In Stock" | "Out of Stock" | "Limited Stock",
      productUrl: "https://...",
      lastUpdated: "2025-12-14T10:30:00Z"
    }
  ],
  lastRefresh: "2025-12-14T10:30:00Z"
}

GET /api/prices/history?days=30
Response: {
  retailers: [
    {
      name: "Amazon UK",
      dataPoints: [
        { date: "2025-12-01", price: 59.99 },
        { date: "2025-12-02", price: 54.99 },
        ...
      ]
    },
    ...
  ]
}

GET /api/health
Response: { status: "ok", lastScrape: "...", activeRetailers: 5 }
```

**Deliverable**: `contracts/api.md` with all endpoints, request/response schemas, error codes

### Component Architecture

**Frontend Component Hierarchy:**

```
App
├── Header (Battlefield branding)
├── Home
│   ├── PriceComparison
│   │   ├── Loading (while fetching)
│   │   ├── ErrorMessage (if all scrapers fail)
│   │   └── RetailerList
│   │       └── PriceCard (for each retailer)
│   │           ├── RetailerInfo (logo, name)
│   │           ├── PriceDisplay (£XX.XX, availability)
│   │           └── BuyButton (link to retailer)
│   └── PriceHistoryChart (optional P3)
└── Footer
```

**Deliverable**: `contracts/components.md` with component props, state, interactions

### Scraper Service Contract

**Base Scraper Interface:**

```javascript
class BaseScraper {
  async scrape() {
    // Returns: { price: number, availability: string, productUrl: string }
    // Throws: ScraperError with reason
  }
  
  validate(data) {
    // Returns: boolean
  }
  
  shouldUsePuppeteer() {
    // Returns: boolean
  }
}
```

**Deliverable**: `contracts/scrapers.md` with scraper interface and error handling

## Phase 2: Implementation Planning

*Note: Detailed task breakdown will be generated with `/tasks` command*

**High-Level Implementation Order:**

1. **Foundation (Week 1)**
   - Setup backend project structure
   - Setup frontend project structure
   - SQLite database initialization
   - Basic Express server with health endpoint

2. **Scraping Infrastructure (Week 1-2)**
   - Implement BaseScraper class
   - Implement each retailer scraper
   - Test scrapers individually
   - Implement scraper service with error handling

3. **Data Layer (Week 2)**
   - Implement database models
   - Implement price service (CRUD operations)
   - Setup scheduled scraping with node-cron
   - Seed database with test data

4. **Backend API (Week 2-3)**
   - Implement /api/prices/current endpoint
   - Implement /api/prices/history endpoint
   - Add rate limiting middleware
   - Add error handling middleware
   - API integration tests

5. **Frontend Core (Week 3-4)**
   - Setup Vite + React project
   - Configure Tailwind with Battlefield theme
   - Implement PriceContext and API service
   - Implement basic layout components
   - Implement PriceCard component
   - Implement RetailerList component

6. **Frontend Integration (Week 4)**
   - Implement Home page with price fetching
   - Add loading and error states
   - Implement responsive breakpoints
   - Add Battlefield branding assets

7. **Price History (Week 5 - P3 Optional)**
   - Implement PriceHistoryChart component
   - Integrate Chart.js
   - Connect to history API endpoint

8. **Polish & Testing (Week 5-6)**
   - E2E tests with Playwright
   - Cross-browser testing
   - Mobile device testing
   - Performance optimization
   - Lighthouse audits

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Retailer blocks scraping | High - loses price source | Implement respectful scraping (delays, user-agents), have backup retailers ready, monitor for changes |
| Scraper breaks due to site changes | High - stale data | Build robust selectors with fallbacks, monitor scraper health, alert on failures |
| SQLite file corruption | Medium - data loss | Regular backups, use WAL mode, implement health checks |
| Slow scraping affects UX | Medium - poor experience | Cache latest prices, show stale data with warning, async scraping doesn't block API |
| Mobile performance issues | Medium - lost users | Optimize images, lazy load history chart, use CDN for assets |

## Success Metrics

- [ ] All 5 UK retailer scrapers working and retrieving valid prices
- [ ] API responds in <500ms with cached price data
- [ ] Frontend loads in <2s on 3G connection
- [ ] Lighthouse Performance score 90+
- [ ] Mobile responsive from 320px to 2560px
- [ ] Price data accuracy 95%+ vs actual retailer sites
- [ ] Zero console errors in production build
- [ ] All P1 and P2 user stories passing acceptance tests

## Next Steps

1. Run `/speckit.analyze` to validate this plan against constitution
2. Execute Phase 0 research for each retailer
3. Run `/tasks` to generate detailed implementation tasks
4. Begin implementation following TDD principles from constitution
