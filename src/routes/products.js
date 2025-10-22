const express = require('express');
const router = express.Router();
const productsData = require('../data/products');

// GET /products - Send all products in JSON
router.get('/', (req, res) => {
    res.json(productsData);
});

// POST /products - Add a new product using request body (JSON)
router.post('/', (req, res) => {
    const newProduct = req.body;
    productsData.push(newProduct);
    res.status(201).json(newProduct);
});

module.exports = router;