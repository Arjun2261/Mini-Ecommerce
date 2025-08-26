const Product = require('../models/productModel');


// GET all products
const getProducts = async (req, res) => {
    const products = await Product.find();
    res.json(products);
};


// POST create new product
const createProduct = async (req, res) => {
    const { name, price, category } = req.body;
    const product = new Product({ name, price, category });
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
};


module.exports = { getProducts, createProduct };