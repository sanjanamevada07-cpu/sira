const sequelize = require('./config/database');
const Banner = require('./models/Banner');

async function syncDb() {
    try {
        await sequelize.sync({ alter: true });
        console.log('Database synced successfully, Banner table created/updated.');
        process.exit(0);
    } catch (error) {
        console.error('Error syncing database:', error);
        process.exit(1);
    }
}

syncDb();
