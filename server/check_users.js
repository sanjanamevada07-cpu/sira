const sequelize = require('./config/database');
const { User } = require('./models');

const checkUsers = async () => {
    try {
        await sequelize.authenticate();
        console.log('DB Connection successful.');

        const users = await User.findAll({
            order: [['createdAt', 'DESC']],
            limit: 5,
            attributes: ['id', 'name', 'email', 'createdAt']
        });

        console.log('Recent Users in Database:');
        if (users.length === 0) {
            console.log('No users found.');
        } else {
            users.forEach(u => console.log(`${u.id}: ${u.name} (${u.email}) - ${u.createdAt}`));
        }

        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

checkUsers();
