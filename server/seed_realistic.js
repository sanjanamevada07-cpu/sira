require('dotenv').config();
const sequelize = require('./config/database');
const { Product, Category } = require('./models/Product');

const seedRealistic = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected...');

        // Clear existing data to prevent duplicates
        await Product.destroy({ where: {} });
        await Category.destroy({ where: {} });
        console.log('Old data cleared.');

        const categoriesData = [
            {
                name: 'Heels',
                image_url: 'https://img.kwcdn.com/product/fancy/22380160-fe55-4172-907d-12a32911e88d.jpg',
                description: 'Premium collection of elegant heels.'
            },
            {
                name: 'Flats',
                image_url: 'https://jmlooks.com/cdn/shop/files/RH-121-Black_4.jpg?v=1752156592&width=493',
                description: 'Comfortable and stylish flats.'
            },
            {
                name: 'Mary Jane',
                image_url: 'https://images.unsplash.com/photo-1621217646535-61266b07daae?auto=format&fit=crop&q=80&w=800',
                description: 'Classic and chic Mary Jane shoes.'
            },
            {
                name: 'Slides',
                image_url: 'https://images.unsplash.com/photo-1533681904393-9ab6eba7b4d3?auto=format&fit=crop&q=80&w=800',
                description: 'Relaxed and easy-to-wear slides.'
            },
            {
                name: 'Jutti',
                image_url: 'https://images.unsplash.com/photo-1605732562742-3023a888e56e?auto=format&fit=crop&q=80&w=800',
                description: 'Traditional and ornate juttis.'
            },
            {
                name: 'Boots',
                image_url: 'https://jmlooks.com/cdn/shop/files/Black_3_Large_2161b41c-072e-4de6-a594-f9f3457c0df0.jpg?v=1761473531&width=493',
                description: 'Durable and fashionable boots.'
            },
            {
                name: 'Loafers',
                image_url: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&q=80&w=800',
                description: 'Smart and sophisticated loafers.'
            },
            {
                name: 'High Heels',
                image_url: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&q=80&w=800',
                description: 'Statement high-heeled footwear.'
            },
            {
                name: 'Wedges',
                image_url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800',
                description: 'Elevated and comfortable wedge shoes.'
            },
            {
                name: 'Sneakers',
                image_url: 'https://jmlooks.com/cdn/shop/files/DSC7360_Large_2c2c3ee3-dc5d-4344-94e9-02166a8863d0.jpg?v=1752149664&width=493',
                description: 'Sporty and modern sneakers.'
            },
            {
                name: 'Sandals',
                image_url: 'https://jmlooks.com/cdn/shop/pro_images/DSC08855_6590bc39-389d-472b-8874-2c0694565612.jpg?v=1719572628&width=800',
                description: 'Open and airy summer sandals.'
            }
        ];

        // Create Categories
        const createdCategories = await Category.bulkCreate(categoriesData);
        console.log('Categories seeded.');

        const catMap = {};
        createdCategories.forEach(c => catMap[c.name] = c.id);

        const products = [
            // HEELS
            { name: 'Chunky block heels', description: 'Elegant cream chunky heels for all-day comfort and style.', price: 1700, CategoryId: catMap['Heels'], size_range: '4-10', image_url: 'https://img.kwcdn.com/product/fancy/22380160-fe55-4172-907d-12a32911e88d.jpg', stock: 45 },
            { name: 'Red Slingback Heels', description: 'Sophisticated red slingbacks with a sleek pointed toe.', price: 2200, CategoryId: catMap['Heels'], size_range: '4-10', image_url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800', stock: 30 },

            // FLATS
            { name: 'Leather Ballet Flats', description: 'Soft black leather flats with a minimal bow detail.', price: 1200, CategoryId: catMap['Flats'], size_range: '4-10', image_url: 'https://jmlooks.com/cdn/shop/files/RH-121-Black_4.jpg?v=1752156592&width=493', stock: 60 },

            // MARY JANE
            { name: 'Vintage Mary Janes', description: 'Classic T-strap Mary Janes with a vintage aesthetic.', price: 1900, CategoryId: catMap['Mary Jane'], size_range: '4-10', image_url: 'https://images.unsplash.com/photo-1621217646535-61266b07daae?auto=format&fit=crop&q=80&w=800', stock: 25 },

            // SLIDES
            { name: 'Summer Slides', description: 'Perfect for the beach or poolside relaxation.', price: 800, CategoryId: catMap['Slides'], size_range: '4-10', image_url: 'https://images.unsplash.com/photo-1533681904393-9ab6eba7b4d3?auto=format&fit=crop&q=80&w=800', stock: 100 },

            // JUTTI
            { name: 'Embroidered Jutti', description: 'Beautifully hand-embroidered traditional Indian juttis.', price: 1500, CategoryId: catMap['Jutti'], size_range: '4-10', image_url: 'https://images.unsplash.com/photo-1605732562742-3023a888e56e?auto=format&fit=crop&q=80&w=800', stock: 40 },

            // BOOTS
            { name: 'Ankle Chelsea Boots', description: 'Durable and stylish black Chelsea boots.', price: 4500, CategoryId: catMap['Boots'], size_range: '4-10', image_url: 'https://jmlooks.com/cdn/shop/files/Black_3_Large_2161b41c-072e-4de6-a594-f9f3457c0df0.jpg?v=1761473531&width=493', stock: 20 },

            // LOAFERS
            { name: 'Penny Loafers', description: 'Classic leather loafers for a sharp, semi-formal look.', price: 3200, CategoryId: catMap['Loafers'], size_range: '4-10', image_url: 'https://images.unsplash.com/photo-1614252331568-69363806f3ae?auto=format&fit=crop&q=80&w=800', stock: 30 },

            // HIGH HEELS
            { name: 'Stiletto Pumps', description: 'Chic stilettos that add a touch of glamour to any evening.', price: 3800, CategoryId: catMap['High Heels'], size_range: '4-10', image_url: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&q=80&w=800', stock: 15 },

            // WEDGES
            { name: 'Cork Wedge Sandals', description: 'Comfortable elevation with a natural cork texture.', price: 2600, CategoryId: catMap['Wedges'], size_range: '4-10', image_url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800', stock: 20 },

            // SNEAKERS
            { name: 'Platform Sneakers', description: 'Modern chunky sneakers with a stylish platform sole.', price: 2800, CategoryId: catMap['Sneakers'], size_range: '4-10', image_url: 'https://jmlooks.com/cdn/shop/files/DSC7360_Large_2c2c3ee3-dc5d-4344-94e9-02166a8863d0.jpg?v=1752149664&width=493', stock: 40 },

            // SANDALS
            { name: 'Strappy Sandals', description: 'Minimalist strappy sandals for everyday wear.', price: 1100, CategoryId: catMap['Sandals'], size_range: '4-10', image_url: 'https://jmlooks.com/cdn/shop/pro_images/DSC08855_6590bc39-389d-472b-8874-2c0694565612.jpg?v=1719572628&width=800', stock: 50 }
        ];

        // Create the Realistic Products
        await Product.bulkCreate(products);
        console.log('Realistic product data seeded successfully!');

        process.exit();
    } catch (error) {
        console.error('Error seeding realistic data:', error);
        process.exit(1);
    }
};

seedRealistic();
