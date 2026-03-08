const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const Banner = sequelize.define('Banner', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    title: {
        type: Sequelize.STRING,
        allowNull: true
    },
    subtitle: {
        type: Sequelize.STRING,
        allowNull: true
    },
    image_url: {
        type: Sequelize.TEXT,
        allowNull: false
    },
    link: {
        type: Sequelize.STRING,
        allowNull: true
    },
    bg_color: {
        type: Sequelize.STRING,
        defaultValue: '#c0392b'
    },
    is_active: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
    },
    productId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
            model: 'Products',
            key: 'id'
        }
    },
    discount_tag: {
        type: Sequelize.STRING,
        allowNull: true
    },
    sale_type: {
        type: Sequelize.STRING,
        allowNull: true
    }
});

module.exports = Banner;
