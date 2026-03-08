import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
    // Load cart from localStorage
    const [cartItems, setCartItems] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
        const sortedCart = savedCart.sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
        setCartItems(sortedCart);
        // By default, select all items
        setSelectedItems(sortedCart.map(item => item.id));
    }, []);

    const updateCart = (newCart) => {
        const sortedCart = [...newCart].sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
        setCartItems(sortedCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
        window.dispatchEvent(new Event('cartUpdated'));
        window.dispatchEvent(new Event('storage'));

        // Remove selection for removed items
        setSelectedItems(prev => prev.filter(id => newCart.some(item => item.id === id)));
    };

    const removeFromCart = (id) => {
        const newCart = cartItems.filter(item => item.id !== id);
        updateCart(newCart);
    };

    const toggleSelectedItem = (id) => {
        setSelectedItems(prev =>
            prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id]
        );
    };

    const toggleSelectAll = () => {
        if (selectedItems.length === cartItems.length && cartItems.length > 0) {
            setSelectedItems([]);
        } else {
            setSelectedItems(cartItems.map(item => item.id));
        }
    };

    // Calculate total only for SELECTED items
    const selectedCartItems = cartItems.filter(item => selectedItems.includes(item.id));
    const total = selectedCartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <div className="animate-fade-in" style={styles.container}>
            <h1 style={styles.title}>Your Shopping Bag</h1>

            {cartItems.length === 0 ? (
                <div style={styles.emptyState}>
                    <p>Your bag is currently empty.</p>
                    <Link to="/shop">
                        <button className="btn-primary" style={{ marginTop: '1rem' }}>Continue Shopping</button>
                    </Link>
                </div>
            ) : (
                <div style={styles.content}>
                    <div style={styles.itemsSection}>
                        <table style={styles.table}>
                            <thead>
                                <tr>
                                    <th style={{ ...styles.th, width: '40px' }}>
                                        <input
                                            type="checkbox"
                                            checked={selectedItems.length === cartItems.length && cartItems.length > 0}
                                            onChange={toggleSelectAll}
                                            style={styles.checkbox}
                                        />
                                    </th>
                                    <th style={styles.th}>Product</th>
                                    <th style={styles.th}>Size</th>
                                    <th style={styles.th}>Price</th>
                                    <th style={styles.th}>Quantity</th>
                                    <th style={styles.th}>Total</th>
                                    <th style={styles.th}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cartItems.map(item => (
                                    <tr key={item.id} style={{
                                        ...styles.tr,
                                        backgroundColor: selectedItems.includes(item.id) ? 'transparent' : '#fcfcfc',
                                        opacity: selectedItems.includes(item.id) ? 1 : 0.7
                                    }}>
                                        <td style={styles.td}>
                                            <input
                                                type="checkbox"
                                                checked={selectedItems.includes(item.id)}
                                                onChange={() => toggleSelectedItem(item.id)}
                                                style={styles.checkbox}
                                            />
                                        </td>
                                        <td style={styles.tdProduct}>
                                            <Link to={`/product/${item.id}`} style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none' }}>
                                                <img src={item.image} alt={item.name} style={styles.image} />
                                                <span style={styles.productName}>{item.name}</span>
                                            </Link>
                                        </td>
                                        <td style={styles.td}>{item.size}</td>
                                        <td style={styles.td}>₹{item.price}</td>
                                        <td style={styles.td}>{item.quantity}</td>
                                        <td style={styles.td}>₹{item.price * item.quantity}</td>
                                        <td style={styles.td}>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                style={styles.removeBtn}
                                            >
                                                ×
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div style={styles.summarySection}>
                        <div style={styles.summaryCard}>
                            <h3 style={styles.summaryTitle}>Order Summary</h3>
                            <div style={styles.row}>
                                <span>Subtotal</span>
                                <span>₹{total}</span>
                            </div>
                            <div style={styles.row}>
                                <span>Shipping</span>
                                <span>Calculated at checkout</span>
                            </div>
                            <div style={styles.divider}></div>
                            <div style={styles.rowTotal}>
                                <span>Total</span>
                                <span>₹{total}</span>
                            </div>
                            <button
                                className="btn-primary"
                                style={{ width: '100%', marginTop: '1.5rem', opacity: selectedItems.length === 0 ? 0.6 : 1 }}
                                disabled={selectedItems.length === 0}
                                onClick={() => navigate('/checkout', { state: { items: selectedCartItems } })}
                            >
                                Proceed to Checkout ({selectedItems.length} items)
                            </button>
                        </div>
                    </div>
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
        minHeight: '60vh',
    },
    title: {
        fontSize: '2.5rem',
        textAlign: 'center',
        marginBottom: '3rem',
        color: '#2c3e50',
    },
    emptyState: {
        textAlign: 'center',
        padding: '4rem',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
    },
    content: {
        display: 'flex',
        gap: '3rem',
        flexWrap: 'wrap',
    },
    itemsSection: {
        flex: '2',
        minWidth: '600px',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
    },
    th: {
        textAlign: 'left',
        padding: '1rem',
        borderBottom: '2px solid #eee',
        color: '#7f8c8d',
        textTransform: 'uppercase',
        fontSize: '0.85rem',
        letterSpacing: '1px',
    },
    tr: {
        borderBottom: '1px solid #eee',
    },
    td: {
        padding: '1.5rem 1rem',
        verticalAlign: 'middle',
    },
    tdProduct: {
        padding: '1.5rem 1rem',
    },
    checkbox: {
        width: '18px',
        height: '18px',
        cursor: 'pointer',
        accentColor: '#2c3e50',
    },
    image: {
        width: '80px',
        height: '80px',
        objectFit: 'cover',
        borderRadius: '4px',
    },
    productName: {
        fontWeight: 'bold',
        color: '#2c3e50',
        fontSize: '1rem',
    },
    removeBtn: {
        background: 'none',
        border: 'none',
        color: '#c0392b',
        fontSize: '1.5rem',
        cursor: 'pointer',
        padding: '0.5rem',
    },
    summarySection: {
        flex: '1',
        minWidth: '300px',
    },
    summaryCard: {
        backgroundColor: '#fff',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        border: '1px solid #eee',
    },
    summaryTitle: {
        fontSize: '1.5rem',
        marginBottom: '1.5rem',
        color: '#2c3e50',
    },
    row: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '1rem',
        color: '#555',
    },
    rowTotal: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '1.2rem',
        fontWeight: 'bold',
        color: '#2c3e50',
        marginTop: '1rem',
    },
    divider: {
        height: '1px',
        backgroundColor: '#eee',
        margin: '1rem 0',
    }
};

export default Cart;
