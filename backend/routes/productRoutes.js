const express = require('express');
const router = express.Router();
const Product = require('../models/productModel');
const { 
    getProducts, 
    getProductById, 
    createProduct, 
    updateProduct, 
    deleteProduct 
} = require('../controllers/productController');

// @desc    Get all products / Create product
router.route('/')
    .get(getProducts)
    .post(createProduct);

// @desc    Get/Update/Delete single product
router.route('/:id')
    .get(getProductById)
    .put(updateProduct)
    .delete(deleteProduct);

module.exports = router;