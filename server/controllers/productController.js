const { Product, Category } = require('../models/Product');
const { Op } = require('sequelize');

// Get all products with filtering
exports.getAllProducts = async (req, res) => {
    try {
        const { search, category, minPrice, maxPrice } = req.query;
        let whereClause = {};

        if (search) {
            whereClause.name = { [Op.like]: `%${search}%` };
        }

        if (category) {
            whereClause.CategoryId = category;
        }

        if (minPrice || maxPrice) {
            whereClause.price = {};
            if (minPrice) whereClause.price[Op.gte] = minPrice;
            if (maxPrice) whereClause.price[Op.lte] = maxPrice;
        }

        const products = await Product.findAll({
            where: whereClause,
            include: [{ model: Category, attributes: ['name'] }]
        });

        res.json(products);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get product by ID
exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            include: [{ model: Category, attributes: ['name'] }]
        });

        if (!product) {
            return res.status(404).json({ msg: 'Product not found' });
        }

        res.json(product);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Create Product (Admin)
exports.createProduct = async (req, res) => {
    try {
        const { name, description, price, categoryId, size_range, image_url, stock } = req.body;

        const product = await Product.create({
            name,
            description,
            price,
            CategoryId: categoryId,
            size_range,
            image_url,
            stock
        });

        res.json(product);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Update Product (Admin)
exports.updateProduct = async (req, res) => {
    try {
        const { name, description, price, categoryId, size_range, image_url, stock } = req.body;

        let product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({ msg: 'Product not found' });
        }

        product.name = name || product.name;
        product.description = description || product.description;
        product.price = price || product.price;
        product.CategoryId = categoryId || product.CategoryId;
        product.size_range = size_range || product.size_range;
        product.image_url = image_url || product.image_url;
        product.stock = stock || product.stock;

        await product.save();
        res.json(product);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Delete Product (Admin)
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id);

        if (!product) {
            return res.status(404).json({ msg: 'Product not found' });
        }

        await product.destroy();
        res.json({ msg: 'Product removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get Categories
exports.getCategories = async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json(categories);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
