const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    name: {
        type: Sequelize.STRING,
        allowNull: false
    },
    email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: Sequelize.STRING,
        allowNull: false
    },
    role: {
        type: Sequelize.STRING,
        defaultValue: 'user' // 'user', 'admin'
    },
    profile_picture: {
        type: Sequelize.TEXT,
        defaultValue: ''
    },
    phone: {
        type: Sequelize.STRING,
        defaultValue: ''
    },
    address: {
        type: Sequelize.TEXT,
        defaultValue: ''
    },
    pincode: {
        type: Sequelize.STRING,
        defaultValue: ''
    }
});

module.exports = User;
