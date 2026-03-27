const Product = require('../models/productModel');

// @desc    Get all products
// @route   GET /api/products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    // Even if empty, returns [] which is valid JSON
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Neural retrieval failed: " + error.message });
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found in neural archive' });
    }
  } catch (error) {
    res.status(400).json({ message: 'Invalid Product ID format' });
  }
};

// @desc    Create new product
// @route   POST /api/products
const createProduct = async (req, res) => {
  try {
    const { name, description, price, countInStock, image, brand, category, aiTags } = req.body;
    
    const product = new Product({
      user: req.user._id, // Assumes 'protect' middleware is used
      name,
      description,
      price,
      countInStock,
      image,
      brand: brand || 'Shemsu',
      category: category || 'Electronics',
      aiTags: aiTags || []
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).json({ message: 'Asset initialization failed: ' + error.message });
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      Object.assign(product, req.body);
      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(400).json({ message: 'Update failed: ' + error.message });
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      // ✅ FIX: .remove() is deprecated in modern Mongoose. Use deleteOne()
      await Product.deleteOne({ _id: req.params.id });
      res.json({ message: 'Product removed from system' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Decommissioning failed: ' + error.message });
  }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };