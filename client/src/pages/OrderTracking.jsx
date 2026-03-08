import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useToast } from '../context/ToastContext';

const OrderTracking = () => {
    const { id } = useParams();
    const { showToast } = useToast();
    const [order, setOrder] = useState(null);
    const [status, setStatus] = useState('');
    const [otpInput, setOtpInput] = useState('');
    const [isDelivered, setIsDelivered] = useState(false);

    useEffect(() => {
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        const currentOrder = orders.find(o => o.id === id);
        if (currentOrder) {
            setOrder(currentOrder);
            setStatus(currentOrder.status);
            if (currentOrder.status === 'Delivered') {
                setIsDelivered(true);
            }
        }
    }, [id]);

    const handleSimulateDelivery = () => {
        showToast('Delivery Partner is at your location! 📦', 'info');
        setStatus('Out for Delivery');
        fetch('http://localhost:5000/api/email/send-otp', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: order.user.email,
                name: order.user.name,
                orderId: order.id,
                otp: order.otp
            })
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    showToast("OTP sent to email 📧", "success");
                } else {
                    showToast("Failed to send OTP", "error");
                }
            });
        // setTimeout(() => {
        //     showToast(`OTP Sent to ${order.user.phone}: ${order.otp}`, 'success');
        // }, 1500);
    };

    const verifyOtp = () => {
        if (otpInput === order.otp) {
            setIsDelivered(true);
            setStatus('Delivered');

            // Update storage
            const orders = JSON.parse(localStorage.getItem('orders') || '[]');
            const updatedOrders = orders.map(o =>
                o.id === id ? { ...o, status: 'Delivered' } : o
            );
            localStorage.setItem('orders', JSON.stringify(updatedOrders));

            // showToast('Order Delivered Successfully! Enjoy your shoes. 👟✨', 'success');
            fetch('http://localhost:5000/api/email/send-order-bill', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: order.user.email,
                    name: order.user.name,
                    orderId: order.id,
                    items: order.items,
                    total: order.total,
                    address: order.user.address,
                    phone: order.user.phone
                })
            })
                .then(res => res.json())
                .then(data => {
                    if (data.success) {
                        showToast('Order Delivered! Bill sent to email 📧', 'success');
                    } else {
                        showToast('Delivery completed but email failed', 'error');
                    }
                });
        } else {
            showToast('Invalid OTP. Please try again.', 'error');
        }
    };

    if (!order) return <div style={styles.centerMsg}>Order not found</div>;

    const steps = ['Confirmed', 'Processing', 'Out for Delivery', 'Delivered'];
    const currentStepIndex = steps.indexOf(status);

    return (
        <div className="animate-fade-in" style={styles.container}>
            <div style={styles.breadcrumb}>
                <Link to="/" style={styles.backLink}>← Back to Home</Link>
            </div>

            <div style={styles.header}>
                <h1 style={styles.title}>Track Your Masterpiece</h1>
                <p style={styles.orderId}>Order ID: {id}</p>
            </div>

            <div style={styles.layout}>
                <div style={styles.mainContent}>
                    {/* TRACKING VISUAL */}
                    <div style={styles.trackingCard}>
                        <div style={styles.stepper}>
                            {steps.map((step, index) => (
                                <div key={step} style={styles.stepWrapper}>
                                    <div style={{
                                        ...styles.stepCircle,
                                        backgroundColor: index <= currentStepIndex ? '#27ae60' : '#ddd'
                                    }}>
                                        {index < currentStepIndex ? '✓' : index + 1}
                                    </div>
                                    <span style={{
                                        ...styles.stepLabel,
                                        fontWeight: index === currentStepIndex ? 'bold' : 'normal',
                                        color: index <= currentStepIndex ? '#2c3e50' : '#95a5a6'
                                    }}>{step}</span>
                                    {index < steps.length - 1 && (
                                        <div style={{
                                            ...styles.stepLine,
                                            backgroundColor: index < currentStepIndex ? '#27ae60' : '#ddd'
                                        }} />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* DELIVERY SIMULATION */}
                    {!isDelivered && (
                        <div style={styles.simulationCard}>
                            <h3 style={styles.cardTitle}>📦 Delivery Simulation</h3>
                            <p style={styles.cardDesc}>Since this is a demo, you can act as the delivery partner here.</p>

                            {status !== 'Out for Delivery' ? (
                                <button
                                    className="btn-primary"
                                    onClick={handleSimulateDelivery}
                                    style={styles.simulateBtn}
                                >
                                    SIMULATE: DELIVERY PARTNER ARRIVED
                                </button>
                            ) : (
                                <div style={styles.otpSection}>
                                    <p style={styles.otpLabel}>Enter OTP from your Phone Message:</p>
                                    <div style={{ display: 'flex', gap: '1rem' }}>
                                        <input
                                            type="text"
                                            placeholder="XXXX"
                                            value={otpInput}
                                            onChange={(e) => setOtpInput(e.target.value)}
                                            style={styles.otpInput}
                                        />
                                        <button className="btn-primary" onClick={verifyOtp}>VERIFY & DELIVER</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {isDelivered && (
                        <div style={styles.successCard}>
                            <h2 style={{ color: '#27ae60' }}>🎉 Delivered!</h2>
                            <p>Your shoes have been successfully delivered. Thank you for shopping with SIRA!</p>
                            <Link to="/shop">
                                <button className="btn-primary" style={{ marginTop: '1.5rem' }}>SHOP MORE</button>
                            </Link>
                        </div>
                    )}
                </div>

                <div style={styles.sidebar}>
                    <div style={styles.infoCard}>
                        <h3 style={styles.cardTitle}>Shipping To</h3>
                        <p style={styles.infoText}><strong>{order.user.name}</strong></p>
                        <p style={styles.infoText}>{order.user.phone}</p>
                        <p style={styles.infoText}>{order.user.address}</p>
                        <p style={styles.infoText}>{order.user.pincode}</p>
                    </div>

                    <div style={styles.infoCard}>
                        <h3 style={styles.cardTitle}>Order Summary</h3>
                        <div style={styles.itemList}>
                            {order.items.map(item => (
                                <div key={item.id} style={styles.itemRow}>
                                    <span>{item.name} (x{item.quantity})</span>
                                    <span>₹{item.price * item.quantity}</span>
                                </div>
                            ))}
                        </div>
                        <div style={styles.divider} />
                        <div style={styles.totalRow}>
                            <span>Total Paid ({order.paymentMethod})</span>
                            <span>₹{order.total}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '1100px',
        margin: '3rem auto',
        padding: '0 2rem',
        minHeight: '80vh',
    },
    breadcrumb: {
        marginBottom: '2rem',
    },
    backLink: {
        textDecoration: 'none',
        color: '#7f8c8d',
        fontWeight: '500',
    },
    header: {
        textAlign: 'center',
        marginBottom: '3rem',
    },
    title: {
        fontSize: '2.2rem',
        color: '#2c3e50',
        marginBottom: '0.5rem',
    },
    orderId: {
        color: '#7f8c8d',
        fontSize: '1rem',
        letterSpacing: '1px',
    },
    layout: {
        display: 'flex',
        gap: '2.5rem',
        flexWrap: 'wrap',
    },
    mainContent: {
        flex: '1.5',
        minWidth: '400px',
    },
    sidebar: {
        flex: '1',
        minWidth: '300px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
    },
    trackingCard: {
        backgroundColor: '#fff',
        padding: '3rem 2rem',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
        marginBottom: '2rem',
    },
    stepper: {
        display: 'flex',
        justifyContent: 'space-between',
        position: 'relative',
    },
    stepWrapper: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        flex: 1,
        position: 'relative',
        zIndex: 1,
    },
    stepCircle: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontWeight: 'bold',
        marginBottom: '10px',
        transition: 'all 0.3s ease',
    },
    stepLabel: {
        fontSize: '0.85rem',
        textAlign: 'center',
    },
    stepLine: {
        position: 'absolute',
        height: '3px',
        width: '100%',
        top: '20px',
        left: 'calc(50% + 20px)',
        zIndex: -1,
    },
    simulationCard: {
        backgroundColor: '#f1f9ff',
        padding: '2rem',
        borderRadius: '12px',
        border: '1px solid #3498db',
    },
    cardTitle: {
        fontSize: '1.1rem',
        marginBottom: '1rem',
        color: '#2c3e50',
    },
    cardDesc: {
        fontSize: '0.9rem',
        color: '#555',
        marginBottom: '1.5rem',
    },
    simulateBtn: {
        backgroundColor: '#3498db',
        color: '#fff',
        padding: '1rem 2rem',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '0.9rem',
        fontWeight: 'bold',
    },
    otpSection: {
        marginTop: '1rem',
    },
    otpLabel: {
        fontSize: '0.9rem',
        marginBottom: '0.8rem',
        fontWeight: 'bold',
    },
    otpInput: {
        padding: '0.8rem',
        borderRadius: '8px',
        border: '1px solid #ddd',
        width: '120px',
        textAlign: 'center',
        fontSize: '1.2rem',
        letterSpacing: '4px',
    },
    successCard: {
        textAlign: 'center',
        padding: '4rem 2rem',
        backgroundColor: '#f8fff8',
        borderRadius: '12px',
        border: '1px solid #27ae60',
    },
    infoCard: {
        backgroundColor: '#fff',
        padding: '1.5rem',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
        border: '1px solid #eee',
    },
    infoText: {
        margin: '0.3rem 0',
        fontSize: '0.95rem',
        color: '#555',
    },
    itemList: {
        marginTop: '1rem',
    },
    itemRow: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '0.9rem',
        margin: '0.5rem 0',
        color: '#666',
    },
    divider: {
        height: '1px',
        backgroundColor: '#eee',
        margin: '1rem 0',
    },
    totalRow: {
        display: 'flex',
        justifyContent: 'space-between',
        fontWeight: 'bold',
        color: '#2c3e50',
    },
    centerMsg: {
        textAlign: 'center',
        padding: '10rem',
        fontSize: '1.5rem',
        color: '#95a5a6',
    }
};

export default OrderTracking;
