const Product = require('../models/productModel');
const asyncHandler = require('express-async-handler');

const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({}); // Fetch from MongoDB
  console.log("Found Products:", products.length); // DEBUG LOG
  res.json(products);
});

module.exports = { getProducts };