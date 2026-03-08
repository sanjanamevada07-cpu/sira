import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const isActive = (path) => location.pathname === path;
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));
    const [cartCount, setCartCount] = useState(0);
    const isLoggedIn = !!localStorage.getItem('token');
    const isAdmin = isLoggedIn && user?.role === 'admin';

    useEffect(() => {
        const handleUserUpdate = () => {
            setUser(JSON.parse(localStorage.getItem('user') || 'null'));
        };

        const updateCartCount = () => {
            const cartItems = JSON.parse(localStorage.getItem('cart') || '[]');
            const count = cartItems.reduce((acc, item) => acc + item.quantity, 0);
            setCartCount(count);
        };

        updateCartCount(); // initial load

        window.addEventListener('userUpdated', handleUserUpdate);
        window.addEventListener('cartUpdated', updateCartCount);
        window.addEventListener('storage', updateCartCount);

        return () => {
            window.removeEventListener('userUpdated', handleUserUpdate);
            window.removeEventListener('cartUpdated', updateCartCount);
            window.removeEventListener('storage', updateCartCount);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
        window.location.reload();
    };

    return (
        <nav style={styles.nav}>
            <div style={styles.container}>
                <div style={styles.logo}>
                    <Link to="/" style={styles.logoLink}>SIRA<span style={{ color: '#c0392b' }}>.</span>com</Link>
                </div>
                <ul style={styles.menu}>
                    <li><Link to="/" style={isActive('/') ? styles.activeLink : styles.link}>Home</Link></li>
                    <li><Link to="/about" style={isActive('/about') ? styles.activeLink : styles.link}>About</Link></li>
                    <li><Link to="/shop" style={isActive('/shop') ? styles.activeLink : styles.link}>Shop</Link></li>
                    <li><Link to="/gallery" style={isActive('/gallery') ? styles.activeLink : styles.link}>Gallery</Link></li>
                    <li>
                        <Link to="/wishlist" style={isActive('/wishlist') ? styles.activeLink : styles.link}>
                            Wishlist
                        </Link>
                    </li>
                    {!isAdmin && (
                        <li>
                            <Link to="/cart" style={isActive('/cart') ? styles.activeLink : styles.link}>
                                Cart <span style={styles.cartCount}>({cartCount})</span>
                            </Link>
                        </li>
                    )}
                    {isAdmin && (
                        <li><Link to="/admin" style={isActive('/admin') ? styles.activeLink : styles.link}>Admin</Link></li>
                    )}
                    {isLoggedIn && user ? (
                        <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Link to="/profile" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <img
                                    src={user.profile_picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'User')}&background=random&color=fff`}
                                    alt="Avatar"
                                    style={{ width: '35px', height: '35px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #ddd' }}
                                />
                                <span style={{ color: '#2c3e50', fontWeight: 'bold', fontSize: '0.9rem' }}>Hello, {user.name}</span>
                            </Link>
                            <span style={{ color: '#ccc' }}>|</span>
                            <span onClick={handleLogout} style={{ ...styles.link, cursor: 'pointer', fontSize: '0.85rem' }}>LOGOUT</span>
                        </li>
                    ) : (
                        <li><Link to="/login" style={isActive('/login') ? styles.activeLink : styles.link}>Login</Link></li>
                    )}
                </ul>
            </div>
        </nav>
    );
};

const styles = {
    nav: {
        backgroundColor: '#fff',
        borderBottom: '1px solid rgba(0,0,0,0.05)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
    },
    container: {
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logo: {
        fontSize: '1.8rem',
        fontWeight: 'bold',
        fontFamily: '"Playfair Display", serif',
        letterSpacing: '-1px',
    },
    logoLink: {
        textDecoration: 'none',
        color: '#2c3e50',
    },
    menu: {
        display: 'flex',
        gap: '2.5rem',
        alignItems: 'center',
        margin: 0,
    },
    link: {
        textDecoration: 'none',
        color: '#7f8c8d',
        fontWeight: '500',
        fontSize: '0.95rem',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        transition: 'color 0.3s',
    },
    activeLink: {
        textDecoration: 'none',
        color: '#2c3e50',
        fontWeight: '700',
        fontSize: '0.95rem',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        borderBottom: '2px solid #c0392b',
        paddingBottom: '4px',
    },
    cartCount: {
        backgroundColor: '#c0392b',
        color: 'white',
        fontSize: '0.75rem',
        padding: '2px 6px',
        borderRadius: '4px',
        marginLeft: '5px',
        verticalAlign: 'middle',
    }
};

export default Navbar;
