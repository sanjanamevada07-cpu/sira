import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Wishlist = () => {
    const [wishlistItems, setWishlistItems] = useState([]);

    useEffect(() => {
        const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        setWishlistItems(savedWishlist);
    }, []);

    const removeFromWishlist = (id) => {
        const newWishlist = wishlistItems.filter(item => item.id !== id);
        setWishlistItems(newWishlist);
        localStorage.setItem('wishlist', JSON.stringify(newWishlist));
        window.dispatchEvent(new Event('wishlistUpdated'));
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>My Wishlist</h1>

            {wishlistItems.length === 0 ? (
                <div style={styles.emptyState}>
                    <p>Your wishlist is currently empty.</p>
                    <Link to="/shop">
                        <button style={styles.btn}>Continue Shopping</button>
                    </Link>
                </div>
            ) : (
                <div style={styles.grid}>
                    {wishlistItems.map(item => (
                        <div key={item.id} style={styles.card}>
                            <img src={item.image} alt={item.name} style={styles.image} />
                            <div style={styles.content}>
                                <h3>{item.name}</h3>
                                <p style={styles.price}>${item.price}</p>
                                <div style={styles.actions}>
                                    <Link to={`/product/${item.id}`} style={styles.viewBtn}>View</Link>
                                    <button onClick={() => removeFromWishlist(item.id)} style={styles.removeBtn}>Remove</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '3rem auto',
        padding: '0 2rem',
    },
    title: {
        fontSize: '2rem',
        textAlign: 'center',
        marginBottom: '2rem',
        color: '#2c3e50',
    },
    emptyState: {
        textAlign: 'center',
        padding: '3rem',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
    },
    btn: {
        marginTop: '1rem',
        padding: '0.8rem 1.5rem',
        backgroundColor: '#2c3e50',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '2rem',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    },
    image: {
        width: '100%',
        height: '250px',
        objectFit: 'cover',
    },
    content: {
        padding: '1rem',
        textAlign: 'center',
    },
    price: {
        color: '#c0392b',
        fontWeight: 'bold',
        margin: '0.5rem 0 1rem',
    },
    actions: {
        display: 'flex',
        gap: '0.5rem',
        justifyContent: 'center',
    },
    viewBtn: {
        padding: '0.5rem 1rem',
        backgroundColor: '#2c3e50',
        color: '#fff',
        textDecoration: 'none',
        borderRadius: '4px',
        fontSize: '0.9rem',
    },
    removeBtn: {
        padding: '0.5rem 1rem',
        backgroundColor: 'transparent',
        border: '1px solid #c0392b',
        color: '#c0392b',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '0.9rem',
    }
};

export default Wishlist;
