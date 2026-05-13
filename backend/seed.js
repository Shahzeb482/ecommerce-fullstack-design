require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const path = require('path');
const fs = require('fs');

// Try to import products from frontend/lib/data.js
// Handle both CommonJS and ES module exports
let products;
const dataPath = path.resolve(__dirname, '../frontend/lib/data.js');

try {
  // Try CommonJS require first
  const dataModule = require(dataPath);
  products = dataModule.products;
} catch (err) {
  // If ES module, read and parse manually
  try {
    console.log('CommonJS require failed, reading file manually...');
    let content = fs.readFileSync(dataPath, 'utf-8');

    // Remove 'export ' keywords
    content = content.replace(/export\s+const/g, 'const');
    content = content.replace(/export\s+default/g, 'const _default =');

    // Evaluate the file content in a sandboxed context
    const vm = require('vm');
    const sandbox = { module: { exports: {} }, exports: {} };
    sandbox.module.exports = sandbox.exports;
    vm.createContext(sandbox);
    vm.runInContext(content + '\n; module.exports = { products };', sandbox);
    products = sandbox.module.exports.products || sandbox.exports.products;
  } catch (parseErr) {
    console.error('Failed to parse data.js:', parseErr.message);
    process.exit(1);
  }
}

if (!products || !Array.isArray(products) || products.length === 0) {
  console.error('No products found in data.js');
  process.exit(1);
}

// Map data.js products to match the new schema
const mappedProducts = products.map((product) => ({
  _id: product.id,
  name: product.title,
  price: product.price,
  image: product.image,
  images: product.images || [],
  colorOptions: product.colorOptions || {},
  description: product.description,
  category: product.category.toLowerCase().trim(),
  sizes: product.sizes || [],
  rating: product.rating || 0,
  stock: product.stock || 50,
}));

const seedDB = async () => {
  try {
    console.log('Connecting to MongoDB...');
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error('MONGODB_URI is not set');
    }
    await mongoose.connect(uri);
    console.log('MongoDB connected');

    console.log('Clearing existing products...');
    await Product.deleteMany({});

    console.log(`Inserting ${mappedProducts.length} products...`);
    const inserted = await Product.insertMany(mappedProducts);
    console.log(`Database seeded: ${inserted.length} products inserted`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
};

seedDB();
