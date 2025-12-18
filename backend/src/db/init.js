import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import db, { run } from './connection.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function initDatabase() {
  try {
    console.log('Initializing database...');
    
    // Read and execute schema
    const schema = fs.readFileSync(join(__dirname, 'schema.sql'), 'utf8');
    const statements = schema.split(';').filter(s => s.trim());
    
    for (const statement of statements) {
      if (statement.trim()) {
        await run(statement);
      }
    }
    
    console.log('Database schema created successfully');
    
    // Seed retailers
    const retailers = [
      {
        name: 'Amazon UK',
        logo_url: '/logos/amazon.png',
        base_url: 'https://www.amazon.co.uk',
        product_url: 'https://www.amazon.co.uk/s?k=battlefield+6+ps5'
      },
      {
        name: 'GAME',
        logo_url: '/logos/game.png',
        base_url: 'https://www.game.co.uk',
        product_url: 'https://www.game.co.uk/en/battlefield-6-ps5'
      },
      {
        name: 'Argos',
        logo_url: '/logos/argos.png',
        base_url: 'https://www.argos.co.uk',
        product_url: 'https://www.argos.co.uk/search/battlefield-6-ps5'
      },
      {
        name: 'Currys',
        logo_url: '/logos/currys.png',
        base_url: 'https://www.currys.co.uk',
        product_url: 'https://www.currys.co.uk/search?q=battlefield+6+ps5'
      },
      {
        name: 'Smyths Toys',
        logo_url: '/logos/smyths.png',
        base_url: 'https://www.smythstoys.com',
        product_url: 'https://www.smythstoys.com/uk/en-gb/search/?text=battlefield+6+ps5'
      }
    ];
    
    for (const retailer of retailers) {
      await run(
        `INSERT OR IGNORE INTO retailers (name, logo_url, base_url, product_url) 
         VALUES (?, ?, ?, ?)`,
        [retailer.name, retailer.logo_url, retailer.base_url, retailer.product_url]
      );
    }
    
    console.log('Retailers seeded successfully');
    
    // Seed product
    await run(
      `INSERT OR IGNORE INTO products (id, name, platform, image_url) 
       VALUES (1, 'Battlefield 6', 'PlayStation 5', '/images/battlefield-6-ps5.jpg')`
    );
    
    console.log('Product seeded successfully');
    console.log('Database initialization complete!');
    
    process.exit(0);
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
}

initDatabase();
