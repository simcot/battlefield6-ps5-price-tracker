# Acceptance Checklist: Battlefield 6 PS5 Price Checker Website

**Purpose**: Verify all requirements are met before considering the feature complete
**Created**: 2025-12-14
**Feature**: [battlefield-6-price-checker.md](battlefield-6-price-checker.md)

## Price Display & Data (Priority P1)

- [ ] CHK001 Homepage displays prices from at least 3 of the 5 UK retailers (Amazon UK, GAME, Argos, Currys, Smyths Toys)
- [ ] CHK002 All prices are displayed in GBP format (£XX.XX)
- [ ] CHK003 Prices are sorted from lowest to highest by default
- [ ] CHK004 Each retailer shows: name, logo, price, and availability status
- [ ] CHK005 Last update timestamp is displayed and accurate
- [ ] CHK006 Battlefield 6 PS5 product image and title are displayed prominently
- [ ] CHK007 Platform badge (PS5) is clearly visible
- [ ] CHK008 Page loads with price data within 2 seconds
- [ ] CHK009 If a scraper fails, that retailer is excluded from display
- [ ] CHK010 If fewer than 3 retailers have valid data, user is prompted to select alternatives

## Scraper Functionality

- [ ] CHK011 Amazon UK scraper successfully retrieves price and availability
- [ ] CHK012 GAME scraper successfully retrieves price and availability
- [ ] CHK013 Argos scraper successfully retrieves price and availability
- [ ] CHK014 Currys scraper successfully retrieves price and availability
- [ ] CHK015 Smyths Toys scraper successfully retrieves price and availability
- [ ] CHK016 Price data refreshes every 6 hours automatically
- [ ] CHK017 Invalid prices (£0.00, negative, malformed) are rejected and retailer excluded
- [ ] CHK018 Scrapers handle rate limiting gracefully without crashing

## Navigation & Interaction (Priority P2)

- [ ] CHK019 Clicking retailer card/button opens correct product page in new tab
- [ ] CHK020 New tab preserves user's current comparison view
- [ ] CHK021 Hovering over retailer card shows visual highlight
- [ ] CHK022 Hovering shows clear call-to-action (e.g., "Buy Now" button)
- [ ] CHK023 All retailer links are valid and lead to correct Battlefield 6 PS5 product page

## Responsive Design (Priority P1)

- [ ] CHK024 Layout works correctly on mobile (320px-767px)
- [ ] CHK025 Layout works correctly on tablet (768px-1023px)
- [ ] CHK026 Layout works correctly on desktop (1024px+)
- [ ] CHK027 Mobile layout uses stacked cards with readable text
- [ ] CHK028 All touch targets are minimum 44x44px on mobile
- [ ] CHK029 Device rotation (portrait/landscape) maintains layout integrity
- [ ] CHK030 Images scale appropriately across all viewports
- [ ] CHK031 Typography is readable on all screen sizes

## Battlefield Branding

- [ ] CHK032 Color scheme matches Battlefield franchise (military greens, blacks, tactical colors)
- [ ] CHK033 Typography reflects Battlefield aesthetic (bold, military-style fonts)
- [ ] CHK034 Overall visual design has sleek, modern, tactical feel
- [ ] CHK035 Battlefield logo or branding elements are incorporated
- [ ] CHK036 Visual hierarchy guides user focus effectively

## Error Handling & Edge Cases

- [ ] CHK037 Loading spinner/skeleton displayed while fetching prices
- [ ] CHK038 Error message displayed if all scrapers fail
- [ ] CHK039 Graceful handling when retailer website is unreachable
- [ ] CHK040 Old data (24+ hours) shows warning to user
- [ ] CHK041 Out of stock items are clearly marked
- [ ] CHK042 Price data validation prevents display of invalid amounts
- [ ] CHK043 No console errors in browser developer tools

## Performance & Accessibility

- [ ] CHK044 Google Lighthouse Performance score is 90+
- [ ] CHK045 Google Lighthouse Accessibility score is 90+
- [ ] CHK046 All interactive elements are keyboard navigable
- [ ] CHK047 Focus indicators are visible on all interactive elements
- [ ] CHK048 Page loads successfully on 3G connection
- [ ] CHK049 Images have appropriate alt text
- [ ] CHK050 Color contrast meets WCAG AA standards

## Price History (Priority P3 - Optional MVP)

- [ ] CHK051 Price history chart displays below current prices
- [ ] CHK052 Chart shows at least 7-30 days of historical data
- [ ] CHK053 Lowest and highest prices are highlighted on chart
- [ ] CHK054 Hovering over data points shows exact price and date
- [ ] CHK055 Chart is responsive and readable on all devices

## Final Verification

- [ ] CHK056 All P1 user stories have been tested and pass
- [ ] CHK057 All P2 user stories have been tested and pass
- [ ] CHK058 Cross-browser testing completed (Chrome, Firefox, Safari, Edge)
- [ ] CHK059 User can complete primary task (find best price) in under 30 seconds
- [ ] CHK060 Code follows constitution principles (component-based, responsive, secure)

## Notes

- Items marked with ✓ are completed and verified
- Failed items should include notes explaining the issue
- P3 items (CHK051-055) are optional for initial release
- If scrapers cannot retrieve data from a retailer, mark as failed and consult user for alternative
