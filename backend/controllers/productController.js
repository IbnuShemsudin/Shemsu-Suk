const Product = require('../models/productModel');

// @desc    Get all products
const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Neural retrieval failed: " + error.message });
    }
};

// @desc    Get single product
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
const createProduct = async (req, res) => {
    try {
        const { name, description, price, countInStock, image, brand, category, aiTags } = req.body;
        
        const product = new Product({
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
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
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