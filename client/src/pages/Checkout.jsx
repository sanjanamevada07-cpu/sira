import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useToast } from '../context/ToastContext';

const Checkout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [checkoutItems, setCheckoutItems] = useState([]);
    const [total, setTotal] = useState(0);
    const [selectedPayment, setSelectedPayment] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        city: '',
        area: '',
        pincode: '',
        phone: ''
    });

    useEffect(() => {
        // Load user data for auto-fill
        const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
        if (storedUser) {
            setFormData(prev => ({
                ...prev,
                name: storedUser.name || '',
                email: storedUser.email || '',
                address: storedUser.address || '',
                pincode: storedUser.pincode || '',
                phone: storedUser.phone || ''
            }));
        }

        // If items are passed via state...
        if (location.state && location.state.items) {
            setCheckoutItems(location.state.items);
            const sum = location.state.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
            setTotal(sum);
        } else {
            const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
            // This is a safety fallback, usually we expect state
            if (savedCart.length > 0) {
                setCheckoutItems(savedCart);
                const sum = savedCart.reduce((acc, item) => acc + item.price * item.quantity, 0);
                setTotal(sum);
            } else {
                navigate('/cart');
            }
        }
    }, [location.state, navigate]);

    const totalQty = checkoutItems.reduce((acc, item) => acc + item.quantity, 0);

    const handlePlaceOrder = () => {

        if (!formData.name || !formData.email || !formData.phone) {
            showToast('Please fill all required fields', 'error');
            return;
        }

        if (selectedPayment === 'cod' && (!formData.address || !formData.city || !formData.pincode)) {
            showToast('Please enter complete shipping address', 'error');
            return;
        }

        const orderId = `SIRA-${Math.floor(100000 + Math.random() * 900000)}`;
        const deliveryFee = 50;
        const finalAmount = total + deliveryFee;

        // Calculate Delivery Date (3 days from now)
        const deliveryDate = new Date();
        deliveryDate.setDate(deliveryDate.getDate() + 3);
        const dateString = deliveryDate.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

        // Store Order for Tracking
        const orderData = {
            id: orderId,
            items: checkoutItems,
            total: finalAmount,
            user: formData,
            status: 'Confirmed',
            paymentMethod: selectedPayment === 'cod' ? 'Cash on Delivery' : 'Google Pay',
            createdAt: new Date().toISOString(),
            otp: Math.floor(1000 + Math.random() * 9000).toString() // Simulated OTP
        };

        const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
        localStorage.setItem('orders', JSON.stringify([...existingOrders, orderData]));

        showToast('Processing your order...', 'info');

        // Remove individual checkout items from the main cart
        const fullCart = JSON.parse(localStorage.getItem('cart') || '[]');
        const remainingCart = fullCart.filter(cartItem =>
            !checkoutItems.some(checkoutItem =>
                checkoutItem.id === cartItem.id && checkoutItem.size === cartItem.size
            )
        );

        localStorage.setItem('cart', JSON.stringify(remainingCart));
        window.dispatchEvent(new Event('cartUpdated'));
        window.dispatchEvent(new Event('storage'));

        setTimeout(() => {
            navigate(`/order-tracking/${orderId}`);
        }, 1500);
    };

    const smartAreaMap = {
        "satellite": { city: "Ahmedabad", pincode: "380015" },
        "cg road": { city: "Ahmedabad", pincode: "380009" },
        "c.g. road": { city: "Ahmedabad", pincode: "380009" },
        "vastrapur": { city: "Ahmedabad", pincode: "380015" },
        "maninagar": { city: "Ahmedabad", pincode: "380008" },
        "bopal": { city: "Ahmedabad", pincode: "380058" },
        "adajan": { city: "Surat", pincode: "395009" },
        "varachha": { city: "Surat", pincode: "395006" },
        "vesu": { city: "Surat", pincode: "395007" },
        "piplod": { city: "Surat", pincode: "395007" },
        "alkapuri": { city: "Vadodara", pincode: "390007" },
        "sayajigunj": { city: "Vadodara", pincode: "390005" },
        "gotri": { city: "Vadodara", pincode: "390021" },
        "kalavad road": { city: "Rajkot", pincode: "360005" }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => {
            const nextForm = { ...prev, [name]: value };

            // Smart detect City/Pincode from Address
            if (name === 'address') {
                const lowerAddr = value.toLowerCase();
                for (const areaName in smartAreaMap) {
                    if (lowerAddr.includes(areaName)) {
                        nextForm.city = smartAreaMap[areaName].city;
                        nextForm.pincode = smartAreaMap[areaName].pincode;
                        break;
                    }
                }
            }
            return nextForm;
        });
    };

    const mrpTotal = checkoutItems.reduce((acc, item) => acc + (item.price * 1.5) * item.quantity, 0);
    const discount = mrpTotal - total;
    const deliveryFee = 50;
    const finalAmount = total + deliveryFee;

    return (
        <div className="animate-fade-in" style={styles.container}>
            <div style={styles.breadcrumb}>
                <Link to="/cart" style={styles.backLink}>← Back to Bag</Link>
            </div>

            <h1 style={styles.title}>Secure Checkout</h1>

            <div style={styles.layout}>
                <div style={styles.formSection}>
                    {/* STEP 1: PAYMENT METHOD */}
                    <div style={styles.card}>
                        {!selectedPayment ? (
                            <>
                                <h3 style={styles.cardTitle}>1. Choose Payment Method</h3>
                                <div style={styles.paymentOptions}>
                                    <label style={styles.radioOption}>
                                        <input
                                            type="radio"
                                            name="payment"
                                            checked={selectedPayment === 'cod'}
                                            onChange={() => setSelectedPayment('cod')}
                                        />
                                        <div style={styles.paymentInfo}>
                                            <span style={styles.paymentName}>Cash on Delivery</span>
                                            <span style={styles.paymentDesc}>Pay when your shoe arrives</span>
                                        </div>
                                    </label>

                                    <label style={styles.radioOption}>
                                        <input
                                            type="radio"
                                            name="payment"
                                            checked={selectedPayment === 'gpay'}
                                            onChange={() => setSelectedPayment('gpay')}
                                        />
                                        <div style={styles.paymentInfo}>
                                            <span style={styles.paymentName}>Google Pay (UPI)</span>
                                            <span style={styles.paymentDesc}>Secure online payment via GPay</span>
                                        </div>
                                    </label>
                                </div>
                            </>
                        ) : (
                            <div className="animate-fade-in" style={styles.selectedBox}>
                                <div>
                                    <p style={styles.stepComplete}>✓ {selectedPayment === 'cod' ? 'Selected: Cash on Delivery' : 'Selected: Google Pay (UPI)'}</p>
                                    <span style={styles.paymentDesc}>{selectedPayment === 'cod' ? 'You will pay when the product arrives.' : 'Please enter your details below and scan the QR code to pay.'}</span>
                                </div>
                                <button style={styles.changeBtn} onClick={() => setSelectedPayment('')}>Change Payment Method</button>
                            </div>
                        )}
                    </div>

                    {/* STEP 2: SHIPPING DETAILS (Shown after payment choice) */}
                    {selectedPayment && (
                        <div className="animate-fade-in" style={{ ...styles.card, marginTop: '2rem' }}>
                            <h3 style={styles.cardTitle}>
                                {selectedPayment === 'cod' ? '2. Shipping & Confirmation' : '2. Payment & Shipping Details'}
                            </h3>
                            <div style={styles.formGrid}>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Full Name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    style={styles.input}
                                />
                                <input
                                    type="text"
                                    name="email"
                                    placeholder="Email Address"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    style={styles.input}
                                />
                                <input
                                    type="text"
                                    name="phone"
                                    placeholder="Mobile Number"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    style={{ ...styles.input, gridColumn: 'span 2' }}
                                />
                                {selectedPayment === 'cod' && (
                                    <>
                                        <input
                                            type="text"
                                            name="address"
                                            placeholder="House/Flat No, Street Name"
                                            value={formData.address}
                                            onChange={handleInputChange}
                                            style={{ ...styles.input, gridColumn: 'span 2' }}
                                        />
                                        <input
                                            type="text"
                                            name="city"
                                            placeholder="City (Auto-detected)"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            style={styles.input}
                                        />
                                        <input
                                            type="text"
                                            name="pincode"
                                            placeholder="Pin Code (Auto-filled)"
                                            value={formData.pincode}
                                            onChange={handleInputChange}
                                            style={styles.input}
                                        />
                                    </>
                                )}
                            </div>

                            {/* {selectedPayment === 'gpay' && (
                                <div style={{ ...styles.qrSection, display: 'block', visibility: 'visible', opacity: 1, border: '2px solid #3498db', marginTop: '2rem' }}>
                                    <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '1rem' }}>
                                        <h4 style={{ ...styles.qrTitle, color: '#3498db', fontSize: '1.1rem', margin: 0 }}>PAYMENT INSTRUCTIONS</h4>
                                        <p style={{ fontSize: '0.85rem', color: '#666', marginTop: '5px' }}>Scan & Pay ₹{finalAmount.toFixed(0)}</p>
                                    </div>
                                    <div style={{ backgroundColor: '#fff', padding: '1rem', display: 'inline-block', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
                                        <img
                                            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`upi://pay?pa=sanjanamevada@okhdfcbank&pn=SIRA&am=${finalAmount.toFixed(2)}&cu=INR`)}`}
                                            alt="GPay QR Code"
                                            style={{ ...styles.qrCode, opacity: 1, display: 'block' }}
                                        />
                                    </div>
                                    <div style={styles.gpayNote}>
                                        <p>✨ Scan with GPay, PhonePe or Paytm to complete your order.</p>
                                    </div>
                                </div>
                            )} */}

                            {selectedPayment === 'gpay' && (
                                <div style={styles.qrSection}>
                                    <h4 style={{ ...styles.qrTitle, color: '#3498db', fontSize: '1.1rem' }}>
                                        ONLINE PAYMENT
                                    </h4>

                                    <p style={{ fontSize: '0.9rem', color: '#555' }}>
                                        Please send payment using UPI to the following ID:
                                    </p>

                                    <div style={{
                                        margin: '15px 0',
                                        padding: '12px',
                                        background: '#f2f4f6',
                                        borderRadius: '6px',
                                        fontWeight: 'bold',
                                        fontSize: '16px'
                                    }}>
                                        sira@okhdfcbank
                                    </div>

                                    <p style={{ fontSize: '0.9rem', color: '#555' }}>
                                        Amount to Pay: <b>₹{finalAmount.toFixed(0)}</b>
                                    </p>

                                    <div style={styles.gpayNote}>
                                        <p>After completing payment click <b>"I HAVE PAID - PLACE ORDER"</b>.</p>
                                    </div>
                                </div>
                            )}
                            <button
                                className="btn-primary"
                                style={styles.placeOrderBtnInForm}
                                onClick={handlePlaceOrder}
                            >
                                {selectedPayment === 'cod'
                                    ? 'PLACE ORDER (CASH ON DELIVERY)'
                                    : 'I HAVE PAID - PLACE ORDER'}
                            </button>
                        </div>
                    )}
                </div>

                <div style={styles.summarySection}>
                    <div style={styles.checkoutCard}>
                        <h3 style={styles.cardTitle}>Order Summary</h3>
                        <div style={styles.itemList}>
                            {checkoutItems.map((item, index) => (
                                <div key={`${item.id}-${index}`} style={styles.itemRow}>
                                    <div style={styles.itemMain}>
                                        <img src={item.image} alt={item.name} style={styles.miniImg} />
                                        <div>
                                            <p style={styles.itemName}>{item.name}</p>
                                            <p style={styles.itemMeta}>Size: {item.size} | Qty: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <span style={styles.itemPrice}>₹{item.price * item.quantity}</span>
                                </div>
                            ))}
                        </div>

                        <div style={styles.totals}>
                            <div style={styles.totalRow}>
                                <span>Total Quantity</span>
                                <span>{totalQty} Items</span>
                            </div>
                            <div style={styles.totalRow}>
                                <span>Total MRP</span>
                                <span style={{ textDecoration: 'line-through' }}>₹{mrpTotal.toFixed(0)}</span>
                            </div>
                            <div style={styles.totalRow}>
                                <span>Bag Discount</span>
                                <span style={{ color: '#27ae60' }}>- ₹{discount.toFixed(0)}</span>
                            </div>
                            <div style={styles.totalRow}>
                                <span>Delivery Fee</span>
                                <span>₹{deliveryFee}</span>
                            </div>
                            <div style={styles.divider}></div>
                            <div style={styles.finalTotalRow}>
                                <span>Total Amount</span>
                                <span>₹{finalAmount.toFixed(0)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '1200px',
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
    title: {
        fontSize: '2rem',
        color: '#2c3e50',
        marginBottom: '3rem',
        fontFamily: '"Playfair Display", serif',
    },
    layout: {
        display: 'flex',
        gap: '3rem',
        flexWrap: 'wrap',
    },
    formSection: {
        flex: '1.5',
        minWidth: '400px',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
    },
    summarySection: {
        flex: '1',
        minWidth: '350px',
    },
    card: {
        backgroundColor: '#fff',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
        border: '1px solid #eee',
    },
    checkoutCard: {
        backgroundColor: '#fff',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
        border: '1px solid #eee',
        position: 'sticky',
        top: '100px',
    },
    cardTitle: {
        fontSize: '1.2rem',
        marginBottom: '1.5rem',
        color: '#2c3e50',
        borderBottom: '1px solid #eee',
        paddingBottom: '0.8rem',
    },
    formGrid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1rem',
    },
    input: {
        padding: '0.8rem',
        borderRadius: '4px',
        border: '1px solid #ddd',
        fontSize: '0.9rem',
    },
    paymentOptions: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
    },
    radioOption: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        cursor: 'pointer',
        padding: '1rem',
        border: '1px solid #eee',
        borderRadius: '8px',
        transition: 'all 0.2s',
    },
    paymentInfo: {
        display: 'flex',
        flexDirection: 'column',
    },
    paymentName: {
        fontWeight: 'bold',
        fontSize: '0.95rem',
        color: '#2c3e50',
    },
    paymentDesc: {
        fontSize: '0.8rem',
        color: '#7f8c8d',
        marginTop: '2px',
    },
    itemList: {
        marginBottom: '2rem',
        maxHeight: '300px',
        overflowY: 'auto',
        paddingRight: '0.5rem',
    },
    itemRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.2rem',
    },
    itemMain: {
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
    },
    miniImg: {
        width: '50px',
        height: '50px',
        objectFit: 'cover',
        borderRadius: '4px',
    },
    itemName: {
        fontSize: '0.9rem',
        fontWeight: 'bold',
        margin: '0',
    },
    itemMeta: {
        fontSize: '0.8rem',
        color: '#7f8c8d',
        margin: '0',
    },
    itemPrice: {
        fontWeight: '600',
        fontSize: '0.9rem',
    },
    totals: {
        backgroundColor: '#f9f9f9',
        padding: '1.5rem',
        borderRadius: '8px',
        marginBottom: '2rem',
    },
    totalRow: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '0.8rem',
        fontSize: '0.9rem',
        color: '#555',
    },
    divider: {
        height: '1px',
        backgroundColor: '#ddd',
        margin: '1rem 0',
    },
    finalTotalRow: {
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '1.2rem',
        fontWeight: 'bold',
        color: '#2c3e50',
    },
    placeOrderBtn: {
        width: '100%',
        padding: '1.2rem',
        fontSize: '1rem',
        letterSpacing: '2px',
        opacity: 0.6,
        cursor: 'not-allowed',
    },
    placeOrderBtnInForm: {
        width: '100%',
        padding: '1.2rem',
        fontSize: '1rem',
        letterSpacing: '2px',
        marginTop: '2rem',
        backgroundColor: '#2c3e50',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    gpayNote: {
        marginTop: '1.5rem',
        padding: '1rem',
        backgroundColor: '#f1f9ff',
        borderRadius: '4px',
        borderLeft: '4px solid #3498db',
        color: '#2980b9',
        fontSize: '0.9rem',
    },
    qrSection: {
        marginTop: '2rem',
        textAlign: 'center',
        padding: '1.5rem',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        border: '1px dashed #ddd',
    },
    qrTitle: {
        fontSize: '0.9rem',
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: '1rem',
    },
    qrCode: {
        width: '180px',
        height: '180px',
        margin: '0 auto',
        display: 'block',
    },
    selectedBox: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        borderLeft: '4px solid #27ae60',
    },
    stepComplete: {
        margin: 0,
        fontWeight: 'bold',
        color: '#27ae60',
        fontSize: '1rem',
    },
    changeBtn: {
        background: 'none',
        border: '1px solid #ddd',
        padding: '5px 12px',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '0.8rem',
        color: '#7f8c8d',
    }
};

export default Checkout;
