require('dotenv').config();
const sequelize = require('./config/database');
const { Product } = require('./models/Product');
const { Op } = require('sequelize');

const checkProductImage = async () => {
    try {
        await sequelize.authenticate();

        const product = await Product.findOne({
            where: {
                name: { [Op.like]: '%Slingback%' }
            }
        });

        if (product) {
            console.log('Product Found:');
            console.log(`Name: ${product.name}`);
            console.log(`Image URL: '${product.image_url}'`); // Quotes to see hidden chars
        } else {
            console.log('Product "Slingback heels" not found.');
        }

        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

checkProductImage();
