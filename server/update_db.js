const sequelize = require('./config/database');
const User = require('./models/User');

const updateDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected...');

        // Sync models with database (alter: true updates tables to match models)
        await sequelize.sync({ alter: true });
        console.log('Database synced successfully!');

        process.exit();
    } catch (err) {
        console.error('Error syncing database:', err);
        process.exit(1);
    }
};

updateDB();
