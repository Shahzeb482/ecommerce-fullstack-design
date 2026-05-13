const Product = require('../models/Product');

// @desc    Create a new product
// @route   POST /api/products
// @access  Admin
exports.createProduct = async (req, res, next) => {
  try {
    const { _id, name, price, image, images, colorOptions, description, category, sizes, rating, stock } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ success: false, message: 'Please provide name, price and category' });
    }

    const productData = { name, price, category };

    // Only include optional fields if provided
    if (_id) productData._id = _id;
    if (image) productData.image = image;
    if (images) productData.images = images;
    if (colorOptions) productData.colorOptions = colorOptions;
    if (description) productData.description = description;
    if (sizes) productData.sizes = sizes;
    if (rating !== undefined) productData.rating = rating;
    if (stock !== undefined) productData.stock = stock;

    const product = await Product.create(productData);

    return res.status(201).json({ success: true, data: product });
  } catch (err) {
    // Handle duplicate key error
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: 'A product with that ID already exists' });
    }
    next(err);
  }
};

// @desc    Update a product by ID
// @route   PUT /api/products/:id
// @access  Admin
exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    return res.status(200).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete a product by ID
// @route   DELETE /api/products/:id
// @access  Admin
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    return res.status(200).json({ success: true, message: 'Product deleted successfully' });
  } catch (err) {
    next(err);
  }
};
