const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const User = require('./User');
const { Product, Category } = require('./Product');
const { Order, OrderItem } = require('./Order');
const Banner = require('./Banner');

// Associations
User.hasMany(Order);
Order.belongsTo(User);

Order.hasMany(OrderItem);
OrderItem.belongsTo(Order);

Product.hasMany(OrderItem);
OrderItem.belongsTo(Product);

Category.hasMany(Product);
Product.belongsTo(Category);

// Banner associations
Banner.belongsTo(Product, { foreignKey: 'productId' });
Product.hasMany(Banner, { foreignKey: 'productId' });

const Review = sequelize.define('Review', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    rating: {
        type: Sequelize.INTEGER,
        allowNull: false
    },
    comment: {
        type: Sequelize.TEXT
    }
});

User.hasMany(Review);
Review.belongsTo(User);

Product.hasMany(Review);
Review.belongsTo(Product);

module.exports = {
    sequelize,
    User,
    Product,
    Category,
    Order,
    OrderItem,
    Review,
    Banner
};
