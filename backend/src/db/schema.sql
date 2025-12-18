-- SQLite Schema for Battlefield 6 PS5 Price Checker

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  platform TEXT NOT NULL,
  image_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Retailers table
CREATE TABLE IF NOT EXISTS retailers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  logo_url TEXT,
  base_url TEXT,
  product_url TEXT,
  scraper_status TEXT DEFAULT 'active',
  last_scrape_success DATETIME,
  last_scrape_attempt DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Prices table
CREATE TABLE IF NOT EXISTS prices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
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
CREATE INDEX IF NOT EXISTS idx_prices_product_retailer ON prices(product_id, retailer_id);
CREATE INDEX IF NOT EXISTS idx_prices_scraped_at ON prices(scraped_at DESC);
CREATE INDEX IF NOT EXISTS idx_retailer_status ON retailers(scraper_status);
