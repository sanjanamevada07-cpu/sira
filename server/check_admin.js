const sequelize = require('./config/database');
const { User } = require('./models');

const checkAdmin = async () => {
    try {
        await sequelize.authenticate();

        const admin = await User.findOne({ where: { email: 'admin@sira.com' } });

        if (admin) {
            console.log('Admin User Found:');
            console.log(`ID: ${admin.id}`);
            console.log(`Name: ${admin.name}`);
            console.log(`Email: ${admin.email}`);
            console.log(`Role: ${admin.role}`);
        } else {
            console.log('Admin User NOT found.');
        }

        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

checkAdmin();
