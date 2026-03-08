const sequelize = require('./config/database');
const { Product, Category, User } = require('./models');
const bcrypt = require('bcryptjs');

const categoriesData = [
    { name: 'Heels', img: 'https://img.kwcdn.com/product/fancy/22380160-fe55-4172-907d-12a32911e88d.jpg' },
    { name: 'Flats', img: 'https://jmlooks.com/cdn/shop/files/RH-121-Black_4.jpg?v=1752156592&width=493' },
    { name: 'Boots', img: 'https://jmlooks.com/cdn/shop/files/Black_3_Large_2161b41c-072e-4de6-a594-f9f3457c0df0.jpg?v=1761473531&width=493' },
    { name: 'Sneakers', img: 'https://jmlooks.com/cdn/shop/files/DSC7360_Large_2c2c3ee3-dc5d-4344-94e9-02166a8863d0.jpg?v=1752149664&width=493' },
    { name: 'Sandals', img: 'https://jmlooks.com/cdn/shop/pro_images/DSC08855_6590bc39-389d-472b-8874-2c0694565612.jpg?v=1719572628&width=800' },
    { name: 'Loafers', img: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&q=80&w=800' },
    { name: 'Wedges', img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800' },
    { name: 'High Heels', img: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&q=80&w=800' },
    { name: 'Slides', img: 'https://images.unsplash.com/photo-1533681904393-9ab6eba7b4d3?auto=format&fit=crop&q=80&w=800' }
];

const seedData = async () => {
    try {
        await sequelize.sync({ force: true }); // WARNING: This clears the database
        console.log('Database synced...');

        // Create Admin User
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);
        await User.create({
            name: 'Admin User',
            email: 'admin@sira.com',
            password: hashedPassword,
            role: 'admin'
        });
        console.log('Admin user created...');

        // Create Categories
        const categoryInstances = await Promise.all(
            categoriesData.map(cat => Category.create({
                name: cat.name,
                image_url: cat.img,
                description: `Premium collection of ${cat.name}`
            }))
        );
        console.log('Categories created...');

        // Create Products (25 per category)
        const size_range = '4-10';
        const products = [];

        for (const category of categoryInstances) {
            for (let i = 1; i <= 25; i++) {
                products.push({
                    name: `${category.name} Type ${i}`, // Placeholder names, can be improved
                    description: `Experience the perfect blend of style and comfort with our ${category.name} Type ${i}. Crafted for the modern woman who values elegance and durability. Classic design suitable for professional and casual settings.`,
                    price: Math.floor(Math.random() * (5000 - 500) + 500), // Random price 500-5000
                    CategoryId: category.id,
                    size_range: size_range,
                    image_url: 'https://via.placeholder.com/300', // Placeholder image
                    stock: 50
                });
            }
        }

        await Product.bulkCreate(products);
        console.log('Products seeded!');

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
