import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useToast } from '../context/ToastContext';

const ProductCard = ({ product }) => {
    const navigate = useNavigate();
    const displayImage = product.image_url || 'https://via.placeholder.com/300';
    const [isLiked, setIsLiked] = React.useState(false);
    const { showToast } = useToast();

    React.useEffect(() => {
        const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        setIsLiked(wishlist.some(item => item.id === product.id));
    }, [product.id]);

    const checkLogin = () => {
        const token = localStorage.getItem('token');
        if (!token) {
            showToast('Please login to continue', 'info');
            navigate('/login');
            return false;
        }
        return true;
    };

    const toggleWishlist = (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!checkLogin()) return;

        const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        let newWishlist;

        if (isLiked) {
            newWishlist = wishlist.filter(item => item.id !== product.id);
        } else {
            newWishlist = [...wishlist, {
                id: product.id,
                name: product.name,
                price: product.price,
                image: displayImage
            }];
        }

        localStorage.setItem('wishlist', JSON.stringify(newWishlist));
        setIsLiked(!isLiked);
        window.dispatchEvent(new Event('wishlistUpdated'));
    };

    const addToCart = (e) => {
        // Prevent navigation to details if clicking add button
        if (e) e.stopPropagation();

        if (!checkLogin()) return;

        const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItem = existingCart.find(item => item.id === product.id);

        let newCart;
        if (existingItem) {
            newCart = existingCart.map(item =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1, addedAt: Date.now() } : item
            );
        } else {
            newCart = [...existingCart, {
                id: product.id,
                name: product.name,
                price: product.price,
                image: displayImage,
                quantity: 1,
                size: 'Standard', // Default size for quick add
                addedAt: Date.now()
            }];
        }

        localStorage.setItem('cart', JSON.stringify(newCart));
        window.dispatchEvent(new Event('cartUpdated'));
        window.dispatchEvent(new Event('storage'));
        showToast(`${product.name} added to cart!`);
    };

    return (
        <div className="hover-card" style={styles.card}>
            <div style={styles.imageContainer}>
                <Link to={`/product/${product.id}`}>
                    <img src={displayImage} alt={product.name} style={styles.image} />
                </Link>
                <div style={styles.badge}>New</div>
                <button
                    onClick={toggleWishlist}
                    style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        background: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '30px',
                        height: '30px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        color: isLiked ? '#c0392b' : '#ccc',
                        fontSize: '1.2rem',
                        zIndex: 2,
                        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
                    }}
                >
                    ♥
                </button>
                <div style={styles.actions}>
                    <Link to={`/product/${product.id}`} style={styles.quickViewBtn}>View Details</Link>
                </div>
            </div>
            <div style={styles.content}>
                <p style={styles.category}>{product.Category?.name || 'Footwear'}</p>
                <h3 style={styles.title}>
                    <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        {product.name}
                    </Link>
                </h3>
                <div style={styles.footer}>
                    <span style={styles.price}>₹{product.price}</span>
                    <button style={styles.addBtn} title="Add to Cart" onClick={addToCart}>+</button>
                </div>
            </div>
        </div>
    );
};

const styles = {
    card: {
        backgroundColor: '#fff',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
    },
    imageContainer: {
        position: 'relative',
        paddingTop: '100%', // 1:1 Aspect Ratio
        overflow: 'hidden',
        backgroundColor: '#f8f9fa',
    },
    image: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 0.5s ease',
    },
    badge: {
        position: 'absolute',
        top: '10px',
        left: '10px',
        backgroundColor: '#c0392b',
        color: 'white',
        padding: '4px 10px',
        fontSize: '0.75rem',
        fontWeight: 'bold',
        borderRadius: '20px',
        zIndex: 2,
    },
    actions: {
        position: 'absolute',
        bottom: '-50px', // Hidden initially
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        transition: 'bottom 0.3s ease',
        paddingBottom: '1rem',
        background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)',
    },
    quickViewBtn: {
        backgroundColor: 'white',
        color: '#2c3e50',
        padding: '0.5rem 1.5rem',
        borderRadius: '20px',
        textDecoration: 'none',
        fontSize: '0.9rem',
        fontWeight: 'bold',
        boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
    },
    content: {
        padding: '1.2rem',
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
    },
    category: {
        color: '#95a5a6',
        fontSize: '0.8rem',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        margin: '0 0 0.5rem',
    },
    title: {
        fontSize: '1.1rem',
        fontWeight: '700',
        margin: '0 0 0.5rem',
        color: '#2c3e50',
    },
    footer: {
        marginTop: 'auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    price: {
        fontSize: '1.2rem',
        fontWeight: 'bold',
        color: '#c0392b', // Accent color
    },
    addBtn: {
        width: '35px',
        height: '35px',
        borderRadius: '50%',
        border: '1px solid #eee',
        backgroundColor: 'white',
        color: '#2c3e50',
        fontSize: '1.2rem',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        lineHeight: '1',
        transition: 'all 0.2s',
    }
};

export default ProductCard;
