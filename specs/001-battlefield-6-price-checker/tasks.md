# Tasks: Battlefield 6 PS5 Price Checker Website

**Input**: Design documents from `.specify/specs/` and `.specify/plans/`
**Prerequisites**: plan.md, spec.md, acceptance checklist

**Tests**: Tests included as optional tasks - implement if following TDD approach from constitution

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create project directory structure: `backend/`, `frontend/`, `shared/`
- [ ] T002 Initialize backend Node.js project with package.json in `backend/`
- [ ] T003 [P] Initialize frontend Vite + React project with package.json in `frontend/`
- [ ] T004 [P] Install backend dependencies: express, sqlite3, puppeteer, cheerio, node-cron, axios, dotenv
- [ ] T005 [P] Install frontend dependencies: react, react-dom, axios, chart.js, react-chartjs-2
- [ ] T006 [P] Install and configure Tailwind CSS in `frontend/`
- [ ] T007 [P] Setup ESLint and Prettier for both backend and frontend
- [ ] T008 Create `.env.example` files in backend and frontend with required variables
- [ ] T009 [P] Create `.gitignore` files excluding node_modules, .env, dist, and database files
- [ ] T010 [P] Create README.md with project overview and setup instructions

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

### Database Setup

- [ ] T011 Create SQLite schema in `backend/src/db/schema.sql` with products, retailers, and prices tables
- [ ] T012 Implement database connection module in `backend/src/db/connection.js` with WAL mode enabled
- [ ] T013 Create database initialization script that runs schema.sql
- [ ] T014 Seed retailers table with 5 UK retailers (Amazon UK, GAME, Argos, Currys, Smyths Toys)
- [ ] T015 Seed products table with Battlefield 6 PS5 product entry

### Backend Core Infrastructure

- [ ] T016 Create Express app entry point in `backend/src/server.js` with basic middleware
- [ ] T017 [P] Implement error handler middleware in `backend/src/api/middleware/error-handler.js`
- [ ] T018 [P] Implement rate limiter middleware in `backend/src/api/middleware/rate-limiter.js`
- [ ] T019 Setup CORS configuration for frontend communication
- [ ] T020 Create health check endpoint in `backend/src/api/routes/health.js`
- [ ] T021 Create retailer configuration file in `backend/src/config/retailers.js` with URLs and selectors

### Models Layer

- [ ] T022 [P] Implement Product model in `backend/src/models/product.js` with CRUD operations
- [ ] T023 [P] Implement Retailer model in `backend/src/models/retailer.js` with CRUD operations
- [ ] T024 [P] Implement Price model in `backend/src/models/price.js` with CRUD and history queries

### Base Scraper Infrastructure

- [ ] T025 Implement BaseScraper class in `backend/src/scrapers/base-scraper.js` with validation and error handling
- [ ] T026 Add price validation utility (format checking, range validation) to BaseScraper
- [ ] T027 Add retry logic with exponential backoff to BaseScraper

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View Current Prices (Priority: P1) 🎯 MVP

**Goal**: Users can see current prices from multiple UK retailers sorted by price

**Independent Test**: Visit homepage and verify prices from at least 3 retailers are displayed in GBP

### Backend - Scraper Implementation

- [ ] T028 [P] [US1] Implement Amazon UK scraper in `backend/src/scrapers/amazon-uk.js` extending BaseScraper
- [ ] T029 [P] [US1] Implement GAME scraper in `backend/src/scrapers/game.js` extending BaseScraper
- [ ] T030 [P] [US1] Implement Argos scraper in `backend/src/scrapers/argos.js` extending BaseScraper
- [ ] T031 [P] [US1] Implement Currys scraper in `backend/src/scrapers/currys.js` extending BaseScraper
- [ ] T032 [P] [US1] Implement Smyths Toys scraper in `backend/src/scrapers/smyths.js` extending BaseScraper
- [ ] T033 [US1] Test each scraper individually and verify price data retrieval
- [ ] T034 [US1] Document which scrapers require Puppeteer vs Cheerio in config

### Backend - Services Layer

- [ ] T035 [US1] Implement ScraperService in `backend/src/services/scraper-service.js` to orchestrate all scrapers
- [ ] T036 [US1] Add error handling to ScraperService to exclude failed retailers
- [ ] T037 [US1] Implement PriceService in `backend/src/services/price-service.js` with getCurrentPrices() method
- [ ] T038 [US1] Add price sorting logic (lowest to highest) to PriceService
- [ ] T039 [US1] Implement SchedulerService in `backend/src/services/scheduler-service.js` with node-cron
- [ ] T040 [US1] Configure SchedulerService to run scrapers every 6 hours
- [ ] T041 [US1] Add manual trigger endpoint for immediate scraping (for testing)

### Backend - API Endpoints

- [ ] T042 [US1] Implement GET /api/prices/current endpoint in `backend/src/api/routes/prices.js`
- [ ] T043 [US1] Add response formatting (product info, prices array, lastRefresh timestamp)
- [ ] T044 [US1] Add caching headers to reduce database load
- [ ] T045 [US1] Test API endpoint returns valid GBP prices sorted by amount

### Frontend - Core Setup

- [ ] T046 [P] [US1] Configure Tailwind CSS with Battlefield color theme in `frontend/tailwind.config.js`
- [ ] T047 [P] [US1] Create Battlefield custom CSS in `frontend/src/styles/battlefield-theme.css` (military greens, tactical fonts)
- [ ] T048 [P] [US1] Create API service client in `frontend/src/services/api.js` with axios
- [ ] T049 [P] [US1] Implement PriceContext in `frontend/src/context/PriceContext.jsx` for global state
- [ ] T050 [P] [US1] Create usePrices custom hook in `frontend/src/hooks/usePrices.js`

### Frontend - Common Components

- [ ] T051 [P] [US1] Create Button component in `frontend/src/components/common/Button.jsx`
- [ ] T052 [P] [US1] Create Card component in `frontend/src/components/common/Card.jsx`
- [ ] T053 [P] [US1] Create Loading spinner component in `frontend/src/components/common/Loading.jsx`
- [ ] T054 [P] [US1] Create ErrorMessage component in `frontend/src/components/common/ErrorMessage.jsx`

### Frontend - Layout Components

- [ ] T055 [US1] Create Header component in `frontend/src/components/layout/Header.jsx` with Battlefield branding
- [ ] T056 [P] [US1] Create Footer component in `frontend/src/components/layout/Footer.jsx`
- [ ] T057 [US1] Add Battlefield 6 logo and PS5 badge to Header

### Frontend - Price Display Components

- [ ] T058 [US1] Create PriceCard component in `frontend/src/components/price/PriceCard.jsx`
- [ ] T059 [US1] Add retailer logo, name, price (£XX.XX), and availability to PriceCard
- [ ] T060 [US1] Style PriceCard with hover effects and Battlefield theme
- [ ] T061 [US1] Create RetailerList component in `frontend/src/components/price/RetailerList.jsx`
- [ ] T062 [US1] Implement price sorting in RetailerList (lowest to highest)
- [ ] T063 [US1] Add visual highlight for lowest price in RetailerList
- [ ] T064 [US1] Create PriceComparison component in `frontend/src/components/price/PriceComparison.jsx`
- [ ] T065 [US1] Integrate Loading and ErrorMessage states in PriceComparison
- [ ] T066 [US1] Add last update timestamp display to PriceComparison

### Frontend - Page Integration

- [ ] T067 [US1] Create Home page in `frontend/src/pages/Home.jsx`
- [ ] T068 [US1] Integrate PriceContext and usePrices hook in Home page
- [ ] T069 [US1] Add automatic price fetching on page load
- [ ] T070 [US1] Display Battlefield 6 PS5 product image and title prominently
- [ ] T071 [US1] Integrate PriceComparison component into Home page
- [ ] T072 [US1] Setup App.jsx with routing and layout structure
- [ ] T073 [US1] Test complete user flow: load page → see prices → verify sorting

### Frontend - Responsive Design

- [ ] T074 [US1] Implement mobile layout (320px-767px) with stacked cards
- [ ] T075 [US1] Implement tablet layout (768px-1023px) with 2-column grid
- [ ] T076 [US1] Implement desktop layout (1024px+) with optimal card sizing
- [ ] T077 [US1] Ensure all touch targets are minimum 44x44px on mobile
- [ ] T078 [US1] Test device rotation maintains layout integrity
- [ ] T079 [US1] Optimize images for different viewport sizes

**Checkpoint**: User Story 1 complete - users can view and compare current prices

---

## Phase 4: User Story 2 - Navigate to Retailer (Priority: P2)

**Goal**: Users can click on a retailer to visit their product page and make a purchase

**Independent Test**: Click any retailer card/button and verify correct product page opens in new tab

### Backend Updates

- [ ] T080 [US2] Ensure product_url is included in /api/prices/current response for each retailer
- [ ] T081 [US2] Validate all retailer URLs are correctly formatted and accessible

### Frontend - Navigation Implementation

- [ ] T082 [US2] Add click handler to PriceCard that opens retailer URL in new tab
- [ ] T083 [US2] Add "Buy Now" or "View Deal" button to PriceCard with clear call-to-action styling
- [ ] T084 [US2] Implement hover state highlighting for retailer cards
- [ ] T085 [US2] Add keyboard navigation support (Enter key to open link)
- [ ] T086 [US2] Ensure new tab opens with rel="noopener noreferrer" for security
- [ ] T087 [US2] Test that original comparison view is preserved when user returns
- [ ] T088 [US2] Add visual feedback on click (button press animation)

**Checkpoint**: User Stories 1 AND 2 complete - users can view prices and navigate to purchase

---

## Phase 5: User Story 4 - Mobile Responsive Experience (Priority: P1)

**Goal**: Ensure full functionality on mobile devices with optimized experience

**Independent Test**: Access website on mobile device and verify all interactions work

**Note**: Most responsive work was done in Phase 3 (US1), this phase is for final polish and testing

### Mobile Optimization

- [ ] T089 [US4] Test on real iOS device (iPhone) - verify layout and interactions
- [ ] T090 [US4] Test on real Android device - verify layout and interactions
- [ ] T091 [US4] Test on mobile browsers: Safari, Chrome, Firefox mobile
- [ ] T092 [US4] Optimize font sizes for mobile readability (minimum 16px for body text)
- [ ] T093 [US4] Ensure retailer logos are visible and crisp on mobile
- [ ] T094 [US4] Test 3G connection speed loading time (should be < 3 seconds)
- [ ] T095 [US4] Add mobile-specific optimizations (lazy loading, image compression)
- [ ] T096 [US4] Test landscape orientation on mobile devices
- [ ] T097 [US4] Verify no horizontal scrolling on any mobile viewport (320px+)

**Checkpoint**: All P1 user stories complete - MVP is functional on all devices

---

## Phase 6: User Story 3 - View Price History (Priority: P3) [OPTIONAL]

**Goal**: Users can see historical price trends to make informed decisions

**Independent Test**: Scroll past current prices and see price history chart with 7-30 days of data

### Backend - History Endpoint

- [ ] T098 [P] [US3] Implement GET /api/prices/history endpoint in `backend/src/api/routes/prices.js`
- [ ] T099 [US3] Add query parameter support for days (default 30, max 90)
- [ ] T100 [US3] Format response with retailer names and data points (date, price)
- [ ] T101 [US3] Implement efficient query with date range indexing
- [ ] T102 [US3] Add caching for history data (refresh hourly)

### Frontend - Price History Chart

- [ ] T103 [P] [US3] Create PriceHistoryChart component in `frontend/src/components/history/PriceHistoryChart.jsx`
- [ ] T104 [US3] Integrate Chart.js with responsive configuration
- [ ] T105 [US3] Implement line chart with multiple datasets (one per retailer)
- [ ] T106 [US3] Add color coding matching retailer colors or Battlefield theme
- [ ] T107 [US3] Implement tooltip showing exact price and date on hover
- [ ] T108 [US3] Highlight lowest and highest prices on chart with markers
- [ ] T109 [US3] Add date range selector (7 days, 14 days, 30 days)
- [ ] T110 [US3] Integrate PriceHistoryChart into Home page below current prices
- [ ] T111 [US3] Ensure chart is responsive on mobile (consider horizontal scroll)
- [ ] T112 [US3] Test chart performance with 90 days of data

**Checkpoint**: All user stories complete including optional price history feature

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final polish, testing, optimization, and deployment preparation

### Error Handling & Edge Cases

- [ ] T113 Handle case when all scrapers fail - show meaningful error message
- [ ] T114 Handle case when <3 retailers have valid data - prompt user
- [ ] T115 Show warning when price data is >24 hours old
- [ ] T116 Handle invalid prices (£0.00, negative) - exclude from display
- [ ] T117 Display clear "Out of Stock" messaging with alternative styling
- [ ] T118 Add retry logic for failed API calls on frontend
- [ ] T119 Implement graceful degradation when JavaScript is disabled

### Performance Optimization

- [ ] T120 Optimize retailer logo images (WebP format, multiple sizes)
- [ ] T121 Implement lazy loading for price history chart
- [ ] T122 Add service worker for offline capability (optional)
- [ ] T123 Minimize and compress CSS/JS bundles
- [ ] T124 Add CDN for static assets (if deploying to production)
- [ ] T125 Optimize database queries with proper indexes
- [ ] T126 Implement API response caching to reduce load

### Testing

- [ ] T127 [P] Write unit tests for BaseScraper validation logic
- [ ] T128 [P] Write unit tests for each retailer scraper
- [ ] T129 [P] Write unit tests for PriceService sorting logic
- [ ] T130 [P] Write integration tests for /api/prices/current endpoint
- [ ] T131 [P] Write integration tests for /api/prices/history endpoint
- [ ] T132 [P] Write React component tests for PriceCard
- [ ] T133 [P] Write React component tests for RetailerList
- [ ] T134 Write E2E test: Load homepage → see prices → click retailer
- [ ] T135 Write E2E test: Mobile viewport → verify responsive layout
- [ ] T136 Write E2E test: Price history chart interaction
- [ ] T137 Test cross-browser compatibility (Chrome, Firefox, Safari, Edge)

### Accessibility

- [ ] T138 Add ARIA labels to all interactive elements
- [ ] T139 Ensure proper heading hierarchy (h1, h2, h3)
- [ ] T140 Add alt text to all images (product, logos)
- [ ] T141 Test keyboard navigation through all interactive elements
- [ ] T142 Ensure focus indicators are visible on all focusable elements
- [ ] T143 Test with screen reader (VoiceOver or NVDA)
- [ ] T144 Verify color contrast meets WCAG AA standards (4.5:1 for text)

### Lighthouse Audits & Optimization

- [ ] T145 Run Lighthouse Performance audit - target 90+
- [ ] T146 Run Lighthouse Accessibility audit - target 90+
- [ ] T147 Run Lighthouse Best Practices audit - target 90+
- [ ] T148 Run Lighthouse SEO audit - target 90+
- [ ] T149 Fix any issues identified by Lighthouse audits
- [ ] T150 Test page load time on 3G connection

### Security

- [ ] T151 Review and sanitize all scraper inputs
- [ ] T152 Implement rate limiting on all API endpoints
- [ ] T153 Add security headers (helmet.js)
- [ ] T154 Ensure no sensitive data in client-side code or logs
- [ ] T155 Review CORS configuration for production
- [ ] T156 Add input validation on all API endpoints
- [ ] T157 Implement request size limits

### Documentation & Deployment

- [ ] T158 Update README.md with complete setup instructions
- [ ] T159 Document environment variables needed for production
- [ ] T160 Create deployment guide for chosen hosting platform
- [ ] T161 Document scraper maintenance procedures
- [ ] T162 Add inline code comments for complex scraping logic
- [ ] T163 Create troubleshooting guide for common issues
- [ ] T164 Document API endpoints with request/response examples
- [ ] T165 Add monitoring/logging setup instructions

### Final Verification (from Acceptance Checklist)

- [ ] T166 Verify all 5 UK retailer scrapers are working
- [ ] T167 Verify all prices display in correct GBP format (£XX.XX)
- [ ] T168 Verify prices sort lowest to highest
- [ ] T169 Verify last update timestamp is accurate
- [ ] T170 Verify Battlefield branding matches aesthetic (colors, fonts, military theme)
- [ ] T171 Verify mobile responsive on real devices (320px to 2560px)
- [ ] T172 Verify all retailer links open correct product pages
- [ ] T173 Verify page loads in <2 seconds
- [ ] T174 Verify no console errors in browser developer tools
- [ ] T175 Complete full acceptance checklist verification

---

## Task Dependencies Summary

**Critical Path** (must be completed in order):
1. Phase 1 (Setup) → Phase 2 (Foundation)
2. Phase 2 complete → Can begin Phase 3, 4, 5 in parallel
3. Phase 3 (US1) mostly complete → Phase 4 (US2) can begin (needs PriceCard component)
4. Phase 5 (US4) requires Phase 3 completion for mobile testing
5. Phase 6 (US3) can be done anytime after Phase 2
6. Phase 7 (Polish) should be done after all user stories complete

**Parallelizable Tasks**:
- Most Phase 1 setup tasks can run in parallel
- Phase 2 models (T022-T024) can be built in parallel
- Phase 3 scrapers (T028-T032) can be built in parallel
- Phase 3 common components (T051-T054) can be built in parallel
- Phase 7 testing tasks (T127-T144) can run in parallel
- Phase 7 audits (T145-T148) can run in parallel

**Estimated Timeline**: 4-6 weeks for full implementation including all P1, P2, and P3 features
