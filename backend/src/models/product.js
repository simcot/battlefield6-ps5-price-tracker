import { run, get, all } from '../db/connection.js';

class Product {
  static async findById(id) {
    return await get('SELECT * FROM products WHERE id = ?', [id]);
  }
  
  static async findAll() {
    return await all('SELECT * FROM products');
  }
  
  static async create(name, platform, imageUrl) {
    const result = await run(
      'INSERT INTO products (name, platform, image_url) VALUES (?, ?, ?)',
      [name, platform, imageUrl]
    );
    return result.id;
  }
  
  static async update(id, name, platform, imageUrl) {
    return await run(
      'UPDATE products SET name = ?, platform = ?, image_url = ? WHERE id = ?',
      [name, platform, imageUrl, id]
    );
  }
}

export default Product;
