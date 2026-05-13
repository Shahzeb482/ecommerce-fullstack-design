const express = require('express');
const Product = require('../models/Product');
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');
const { createProduct, updateProduct, deleteProduct } = require('../controllers/productController');

const router = express.Router();

// ─── Public GET routes (unchanged) ───────────────────────────────────

// GET /api/products
router.get('/', async (req, res, next) => {
  try {
    const { search, category } = req.query;
    const filter = {};

    if (category) {
      filter.category = { $regex: category, $options: 'i' };
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }

    const products = await Product.find(filter);
    return res.status(200).json(products);
  } catch (err) {
    next(err);
  }
});

// GET /api/products/category/:category  ← NEW ROUTE
// Must be defined BEFORE /:id to avoid matching "category" as an id
router.get('/category/:category', async (req, res, next) => {
  try {
    const products = await Product.find({
      category: { $regex: new RegExp(`^${req.params.category}$`, 'i') },
    });
    return res.status(200).json(products);
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    return res.status(200).json(product);
  } catch (err) {
    next(err);
  }
});

// ─── Admin-only mutation routes ──────────────────────────────────────

// POST /api/products — Create a new product (admin only)
router.post('/', verifyToken, verifyAdmin, createProduct);

// PUT /api/products/:id — Update a product (admin only)
router.put('/:id', verifyToken, verifyAdmin, updateProduct);

// DELETE /api/products/:id — Delete a product (admin only)
router.delete('/:id', verifyToken, verifyAdmin, deleteProduct);

module.exports = router;
