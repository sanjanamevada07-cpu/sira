import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer style={styles.footer}>
            <div style={styles.container}>
                <div style={styles.column}>
                    <h3 style={styles.logo}>SIRA<span style={{ color: '#c0392b' }}>.</span>com</h3>
                    <p style={styles.text}>
                        Elevating the everyday with footwear designed for the modern woman.
                        Blending classic elegance with contemporary comfort.
                    </p>
                </div>
                <div style={styles.column}>
                    <h4 style={styles.heading}>Explore</h4>
                    <ul style={styles.list}>
                        <li><Link to="/" style={styles.link}>Home</Link></li>
                        <li><Link to="/about" style={styles.link}>About Us</Link></li>
                        <li><Link to="/shop" style={styles.link}>Shop Collection</Link></li>
                    </ul>
                </div>
                <div style={styles.column}>
                    <h4 style={styles.heading}>Service</h4>
                    <ul style={styles.list}>
                        <li><Link to="/login" style={styles.link}>My Account</Link></li>
                        <li><Link to="/cart" style={styles.link}>Shopping Cart</Link></li>
                        <li><a href="#" style={styles.link}>Shipping Policy</a></li>
                    </ul>
                </div>
                <div style={styles.column}>
                    <h4 style={styles.heading}>Connect</h4>
                    <ul style={styles.list}>
                        <li><a href="#" style={styles.link}>Instagram</a></li>
                        <li><a href="#" style={styles.link}>Facebook</a></li>
                        <li><a href="#" style={styles.link}>Pinterest</a></li>
                    </ul>
                </div>
            </div>
            <div style={styles.bottom}>
                <p>&copy; {new Date().getFullYear()} SIRA.com. All rights reserved.</p>
            </div>
        </footer>
    );
};

const styles = {
    // footer: {
    //     backgroundColor: '#2c3e50',
    //     color: '#fff',
    //     marginTop: 'auto',
    // },
    footer: {
        backgroundColor: '#2c3e50',
        color: '#fff',
        marginTop: 'auto',
        width: '100%'
    },
    container: {
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '4rem 2rem',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '3rem',
        justifyContent: 'space-between',
    },
    column: {
        flex: 1,
        minWidth: '200px',
    },
    logo: {
        color: '#fff',
        fontSize: '2rem',
        fontFamily: '"Playfair Display", serif',
        marginBottom: '1rem',
    },
    text: {
        lineHeight: '1.6',
        color: '#bdc3c7',
    },
    heading: {
        fontSize: '1.1rem',
        marginBottom: '1.5rem',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        color: '#ecf0f1',
    },
    list: {
        listStyle: 'none',
        padding: 0,
    },
    link: {
        display: 'block',
        marginBottom: '0.8rem',
        color: '#bdc3c7',
        textDecoration: 'none',
        transition: 'color 0.3s',
    },
    bottom: {
        borderTop: '1px solid rgba(255,255,255,0.1)',
        textAlign: 'center',
        padding: '1.5rem',
        color: '#7f8c8d',
        fontSize: '0.9rem',
    }
};

export default Footer;
