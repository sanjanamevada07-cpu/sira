import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, [selectedCategory]);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            let url = '/api/products';
            if (selectedCategory) {
                url += `?category=${selectedCategory}`;
            }
            const res = await axios.get(url);
            setProducts(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const res = await axios.get('/api/products/categories');
            setCategories(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={styles.pageContainer}>
            <header style={styles.header}>
                <h1 style={styles.title}>The Collection</h1>
                <p style={styles.subtitle}>Discover our range of handcrafted footwear.</p>
            </header>

            <div style={styles.layout}>
                <aside style={styles.sidebar}>
                    <h3 style={styles.filterTitle}>Categories</h3>
                    <ul style={styles.categoryList}>
                        <li
                            style={selectedCategory === '' ? styles.activeCategoryItem : styles.categoryItem}
                            onClick={() => setSelectedCategory('')}
                        >
                            All Collection
                        </li>
                        {categories.map(cat => (
                            <li
                                key={cat.id}
                                style={selectedCategory === String(cat.id) ? styles.activeCategoryItem : styles.categoryItem}
                                onClick={() => setSelectedCategory(String(cat.id))}
                            >
                                {cat.name}
                            </li>
                        ))}
                    </ul>
                </aside>

                <main style={styles.main}>
                    {loading ? (
                        <div style={styles.loading}>Loading exclusive styles...</div>
                    ) : products.length === 0 ? (
                        <div style={styles.noResults}>No products found in this category.</div>
                    ) : (
                        <div style={styles.grid}>
                            {products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

const styles = {
    pageContainer: {
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '2rem',
    },
    header: {
        textAlign: 'center',
        marginBottom: '4rem',
        marginTop: '2rem',
    },
    title: {
        fontSize: '3rem',
        color: '#2c3e50',
        marginBottom: '1rem',
    },
    subtitle: {
        fontSize: '1.2rem',
        color: '#7f8c8d',
    },
    layout: {
        display: 'flex',
        gap: '3rem',
        alignItems: 'flex-start',
    },
    sidebar: {
        width: '250px',
        padding: '2rem',
        backgroundColor: '#fff',
        borderRadius: '4px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        position: 'sticky',
        top: '100px',
    },
    main: {
        flex: 1,
    },
    filterTitle: {
        fontSize: '0.9rem',
        textTransform: 'uppercase',
        letterSpacing: '1.5px',
        marginBottom: '2rem',
        color: '#95a5a6',
        fontWeight: 'bold',
        borderBottom: '1px solid #eee',
        paddingBottom: '1rem',
    },
    categoryList: {
        listStyle: 'none',
        padding: 0,
        margin: 0,
    },
    categoryItem: {
        padding: '0.8rem 0',
        cursor: 'pointer',
        color: '#7f8c8d',
        transition: 'all 0.3s ease',
        fontSize: '1rem',
        borderBottom: '1px solid transparent',
        fontFamily: '"Playfair Display", serif',
    },
    activeCategoryItem: {
        padding: '0.8rem 0',
        cursor: 'pointer',
        color: '#2c3e50',
        fontWeight: 'bold',
        fontSize: '1.1rem',
        borderBottom: '1px solid #c0392b',
        fontFamily: '"Playfair Display", serif',
    },
    loading: {
        textAlign: 'center',
        fontSize: '1.5rem',
        color: '#7f8c8d',
        padding: '4rem',
    },
    noResults: {
        textAlign: 'center',
        fontSize: '1.2rem',
        padding: '4rem',
        color: '#7f8c8d',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '2.5rem',
    },
};

export default Shop;
