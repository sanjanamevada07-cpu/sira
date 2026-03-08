const sequelize = require('./config/database');
const { User } = require('./models');

const checkData = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');

        const user = await User.findOne({ where: { email: 'shivi@gmail.com' } });
        if (user) {
            console.log(`User found: ${user.email} (ID: ${user.id})`);
        } else {
            console.log('User shivi@gmail.com NOT found.');
        }

        process.exit();
    } catch (error) {
        console.error('Unable to connect to the database:', error);
        process.exit(1);
    }
};

checkData();
