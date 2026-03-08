require('dotenv').config();
const sequelize = require('./config/database');

const migrate = async () => {
    try {
        await sequelize.authenticate();
        console.log('Migrating image_url to TEXT...');
        await sequelize.query('ALTER TABLE Products MODIFY image_url TEXT;');
        console.log('Migration successful.');
        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

migrate();
