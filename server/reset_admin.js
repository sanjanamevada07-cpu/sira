const sequelize = require('./config/database');
const { User } = require('./models');
const bcrypt = require('bcryptjs');

const resetAdmin = async () => {
    try {
        await sequelize.authenticate();
        console.log('DB Connection successful.');

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);

        let admin = await User.findOne({ where: { email: 'admin@sira.com' } });

        if (admin) {
            admin.password = hashedPassword;
            admin.role = 'admin'; // Ensure role is admin
            await admin.save();
            console.log('Admin password updated to: admin123');
        } else {
            await User.create({
                name: 'Admin User',
                email: 'admin@sira.com',
                password: hashedPassword,
                role: 'admin'
            });
            console.log('Admin user created with password: admin123');
        }

        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

resetAdmin();
