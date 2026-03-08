const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const { Banner, Product } = require('./models/index');
const sequelize = require('./config/database');

async function seedClassicBanners() {
    try {
        await sequelize.authenticate();
        await sequelize.sync({ alter: true });

        const count = await Banner.count();
        if (count > 0) {
            console.log('Banners already exist.');
            process.exit(0);
        }

        // Get a sample product to link if any exist
        const sampleProduct = await Product.findOne();

        await Banner.bulkCreate([
            {
                title: "Traditional Festival Sale",
                subtitle: "Upto 60% Off on Ethnic Collection",
                image_url: "https://images.unsplash.com/photo-1596702994230-9993358055ee?auto=format&fit=crop&w=1200",
                link: "/shop",
                bg_color: "#c0392b",
                productId: sampleProduct ? sampleProduct.id : null
            },
            {
                title: "New Arrivals: Summer 2026",
                subtitle: "Classic Elegance for Every Step",
                image_url: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200",
                link: "/shop",
                bg_color: "#2c3e50"
            }
        ]);

        console.log('Sample classic banners seeded!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding banners:', error);
        process.exit(1);
    }
}

seedClassicBanners();
