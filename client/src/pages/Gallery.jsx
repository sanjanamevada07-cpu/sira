import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Gallery = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('/api/products');
                const sortedProducts = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                setProducts(sortedProducts);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching gallery products:', err);
                setLoading(false);
            }
        };

        const fetchCategories = async () => {
            try {
                const res = await axios.get('/api/products/categories');
                setCategories(res.data);
            } catch (err) {
                console.error('Error fetching categories:', err);
            }
        };

        fetchProducts();
        fetchCategories();
    }, []);

    const categoryNames = ['All', ...categories.map(c => c.name)];

    const latestPerCategory = {};
    products.forEach(p => {
        const catName = p.Category?.name || 'Uncategorized';
        if (!latestPerCategory[catName]) {
            latestPerCategory[catName] = p;
        }
    });
    const allCategoriesLatestProducts = Object.values(latestPerCategory);

    const filteredImages = filter === 'All'
        ? allCategoriesLatestProducts
        : products.filter(p => (p.Category?.name || 'Uncategorized') === filter);

    return (
        <div className="section-padding" style={{ maxWidth: '1400px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Our Gallery</h1>
                <p style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>Explore our collection of premium footwear.</p>
            </div>

            {/* Filter Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
                {categoryNames.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className="btn-primary"
                        style={{
                            backgroundColor: filter === cat ? 'var(--accent)' : 'var(--light)',
                            color: filter === cat ? 'white' : 'var(--text)',
                            border: filter === cat ? 'none' : '1px solid #ddd',
                            padding: '0.5rem 1.5rem',
                            fontSize: '0.9rem',
                            fontWeight: '600',
                            borderRadius: '50px',
                            boxShadow: filter === cat ? 'var(--shadow-md)' : 'none',
                        }}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Gallery Grid */}
            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '2rem'
                }}
            >
                {filteredImages.map((image) => (
                    <div
                        key={image.id}
                        style={{
                            borderRadius: '20px',
                            overflow: 'hidden',
                            position: 'relative',
                            height: '380px',
                            cursor: 'pointer',
                            boxShadow: 'var(--shadow-sm)',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-10px)';
                            e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                        }}
                    >
                        <img
                            src={image.image_url || 'https://via.placeholder.com/600'}
                            alt={image.name}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transition: 'transform 0.6s ease'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        />
                        <div style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)',
                            padding: '2rem 1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            color: 'white',
                            justifyContent: 'flex-end',
                            height: '50%'
                        }}>
                            <h3 style={{
                                margin: '0 0 0.5rem 0',
                                fontSize: '1.4rem',
                                fontFamily: '"Playfair Display", serif',
                                color: 'white'
                            }}>
                                {image.name}
                            </h3>
                            <span style={{
                                fontSize: '0.8rem',
                                textTransform: 'uppercase',
                                letterSpacing: '2px',
                                opacity: 0.8,
                                fontWeight: '300'
                            }}>
                                {image.Category?.name || 'Uncategorized'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Gallery;
