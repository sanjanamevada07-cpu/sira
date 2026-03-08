require('dotenv').config();
const sequelize = require('./config/database');
const { Product, Category } = require('./models/Product');

const testProduct = async () => {
    try {
        await sequelize.authenticate();

        // Find first product
        const product = await Product.findOne({
            include: [{ model: Category, attributes: ['name'] }]
        });

        if (product) {
            console.log('Product Found:');
            console.log(JSON.stringify(product.toJSON(), null, 2));
        } else {
            console.log('No products found in DB.');
        }

        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

testProduct();
