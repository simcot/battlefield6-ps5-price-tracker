export const retailers = {
  'amazon-uk': {
    name: 'Amazon UK',
    url: 'https://www.amazon.co.uk/s?k=battlefield+6+ps5',
    selectors: {
      price: '.a-price-whole, .a-price .a-offscreen',
      availability: '.a-declarative .a-size-medium, [data-csa-c-type="element"]',
      product: '[data-component-type="s-search-result"]'
    },
    usePuppeteer: true
  },
  'game': {
    name: 'GAME',
    url: 'https://www.game.co.uk/en/battlefield-6-ps5',
    selectors: {
      price: '.price, [data-test="price"]',
      availability: '.availability, [data-test="stock-status"]',
      product: '.product'
    },
    usePuppeteer: false
  },
  'argos': {
    name: 'Argos',
    url: 'https://www.argos.co.uk/search/battlefield-6-ps5',
    selectors: {
      price: '[data-test="component-product-price"]',
      availability: '[data-test="component-product-availability"]',
      product: '[data-test="component-product-card"]'
    },
    usePuppeteer: true
  },
  'currys': {
    name: 'Currys',
    url: 'https://www.currys.co.uk/search?q=battlefield+6+ps5',
    selectors: {
      price: '.price, [data-test="price"]',
      availability: '.availability-status, [data-test="availability"]',
      product: '.product-card'
    },
    usePuppeteer: true
  },
  'smyths': {
    name: 'Smyths Toys',
    url: 'https://www.smythstoys.com/uk/en-gb/search/?text=battlefield+6+ps5',
    selectors: {
      price: '.price, .product-price',
      availability: '.stock-status, .availability',
      product: '.product-item'
    },
    usePuppeteer: false
  }
};

export default retailers;
