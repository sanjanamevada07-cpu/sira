import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

import { useToast } from '../context/ToastContext';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedSize, setSelectedSize] = useState('');
    const [isLiked, setIsLiked] = useState(false);
    const [showSizeChart, setShowSizeChart] = useState(false);
    const [showZoom, setShowZoom] = useState(false);

    useEffect(() => {
        const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        if (product) {
            setIsLiked(wishlist.some(item => item.id === product.id));
        }
    }, [product]);

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await axios.get(`/api/products/${id}`);
            setProduct(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setError('Failed to load product details');
            setLoading(false);
        }
    };

    const checkLogin = () => {
        const token = localStorage.getItem('token');
        if (!token) {
            showToast('Please login to continue', 'info');
            navigate('/login');
            return false;
        }
        return true;
    };

    if (loading) return (
        <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ fontSize: '2rem' }}>👠</div>
            <p style={{ color: '#7f8c8d', fontSize: '1.1rem', fontFamily: '"Playfair Display", serif' }}>Loading masterpiece...</p>
        </div>
    );

    if (error) return (
        <div style={styles.centerMsg}>
            <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>
            <button onClick={fetchProduct} className="btn-primary" style={{ padding: '0.5rem 1rem' }}>Retry</button>
        </div>
    );

    if (!product) return <div style={styles.centerMsg}>Product not found</div>;

    const sizeList = [];
    if (product.size_range && product.size_range.includes('-')) {
        const sizes = product.size_range.split('-');
        for (let i = parseInt(sizes[0]); i <= parseInt(sizes[1]); i++) {
            sizeList.push(i);
        }
    } else {
        // Fallback if size range format is different or single size
        sizeList.push(product.size_range || 'Standard');
    }

    const displayImage = product.image_url || 'https://via.placeholder.com/300';

    const addToCart = () => {
        if (!checkLogin()) return;

        const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItem = existingCart.find(item => item.id === product.id && item.size === selectedSize);

        let newCart;
        if (existingItem) {
            newCart = existingCart.map(item =>
                item.id === product.id && item.size === selectedSize
                    ? { ...item, quantity: item.quantity + 1, addedAt: Date.now() }
                    : item
            );
        } else {
            newCart = [...existingCart, {
                id: product.id,
                name: product.name,
                price: product.price,
                image: displayImage,
                quantity: 1,
                size: selectedSize,
                addedAt: Date.now()
            }];
        }

        localStorage.setItem('cart', JSON.stringify(newCart));
        window.dispatchEvent(new Event('cartUpdated'));
        window.dispatchEvent(new Event('storage'));
        showToast(`${product.name} (Size: ${selectedSize}) added to cart!`);
    };

    const toggleWishlist = () => {
        if (!checkLogin()) return;

        const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        let newWishlist;

        if (isLiked) {
            newWishlist = wishlist.filter(item => item.id !== product.id);
            showToast('Removed from Wishlist', 'info');
        } else {
            newWishlist = [...wishlist, {
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image_url || 'https://via.placeholder.com/300'
            }];
            showToast('Added to Wishlist!');
        }

        localStorage.setItem('wishlist', JSON.stringify(newWishlist));
        setIsLiked(!isLiked);
        window.dispatchEvent(new Event('wishlistUpdated'));
    };

    return (
        <div className="animate-fade-in" style={styles.container}>
            <div style={styles.breadcrumb}>
                <Link to="/shop" style={styles.backLink}>← Back to Collection</Link>
            </div>

            <div style={styles.wrapper}>
                <div style={styles.imageSection}>
                    <img
                        src={displayImage}
                        alt={product.name}
                        style={{ ...styles.image, cursor: 'zoom-in' }}
                        onClick={() => setShowZoom(true)}
                        title="Click to zoom"
                    />
                    <p style={{ textAlign: 'center', fontSize: '0.78rem', color: '#aaa', marginTop: '0.5rem' }}>🔍 Click image to zoom</p>
                </div>

                <div style={styles.infoSection}>
                    <span style={styles.category}>{product.Category?.name || 'Footwear'}</span>
                    <h1 style={styles.title}>{product.name}</h1>
                    <p style={styles.price}>₹{product.price}</p>

                    <div style={styles.divider}></div>

                    <p style={styles.description}>{product.description}</p>

                    <div style={styles.selectionArea}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <p style={styles.label}>Select Size (UK/India)</p>
                            <button
                                onClick={() => setShowSizeChart(true)}
                                style={styles.sizeChartLink}
                            >
                                📏 Size Chart
                            </button>
                        </div>
                        <div style={styles.sizes}>
                            {sizeList.map(size => (
                                <button
                                    key={size}
                                    style={{
                                        ...styles.sizeBtn,
                                        backgroundColor: selectedSize === size ? '#2c3e50' : 'transparent',
                                        color: selectedSize === size ? '#fff' : '#2c3e50',
                                        borderColor: '#2c3e50',
                                    }}
                                    onClick={() => setSelectedSize(size)}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div style={styles.actions}>
                        <button
                            className="btn-primary"
                            style={{ ...styles.addToCartBtn, opacity: selectedSize ? 1 : 0.6 }}
                            disabled={!selectedSize}
                            onClick={addToCart}
                        >
                            {selectedSize ? 'ADD TO CART' : 'SELECT SIZE'}
                        </button>
                        <button
                            className="btn-primary"
                            style={{
                                ...styles.buyNowBtn,
                                opacity: selectedSize ? 1 : 0.6,
                                backgroundColor: '#c0392b'
                            }}
                            disabled={!selectedSize}
                            onClick={() => {
                                if (!checkLogin()) return;
                                navigate('/checkout', {
                                    state: {
                                        items: [{
                                            id: product.id,
                                            name: product.name,
                                            price: product.price,
                                            image: displayImage,
                                            quantity: 1,
                                            size: selectedSize
                                        }]
                                    }
                                });
                            }}
                        >
                            BUY NOW
                        </button>
                        <button
                            style={{
                                ...styles.wishlistBtn,
                                backgroundColor: isLiked ? '#c0392b' : 'transparent',
                                color: isLiked ? '#fff' : '#c0392b'
                            }}
                            onClick={toggleWishlist}
                        >
                            ♥
                        </button>
                    </div>

                    <div style={styles.meta}>
                        <p>✓ Free Standard Shipping</p>
                        <p>✓ 10-Day Returns</p>
                    </div>
                </div>
            </div>

            {/* SIZE CHART MODAL */}
            {showSizeChart && (
                <div style={styles.modalOverlay} onClick={() => setShowSizeChart(false)}>
                    <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
                        <div style={styles.modalHeader}>
                            <h2 style={{ margin: 0 }}>Footwear Size Guide</h2>
                            <button style={styles.closeBtn} onClick={() => setShowSizeChart(false)}>×</button>
                        </div>

                        <div style={styles.modalBody}>
                            <div style={styles.guideGrid}>
                                <div style={styles.tableSection}>
                                    <h3 style={styles.subTitle}>Size Conversion (UK/India)</h3>
                                    <table style={styles.sizeTable}>
                                        <thead>
                                            <tr style={{ borderBottom: '2px solid #2c3e50' }}>
                                                <th>UK/India</th>
                                                <th>US</th>
                                                <th>EU</th>
                                                <th>Length (cm)</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {[
                                                { uk: '3', us: '4', eu: '36', cm: '22.0' },
                                                { uk: '4', us: '5', eu: '37', cm: '23.0' },
                                                { uk: '5', us: '6', eu: '38', cm: '24.0' },
                                                { uk: '6', us: '7', eu: '39', cm: '25.0' },
                                                { uk: '7', us: '8', eu: '40', cm: '26.0' },
                                                { uk: '8', us: '9', eu: '41', cm: '27.0' },
                                                { uk: '9', us: '10', eu: '42', cm: '28.0' },
                                                { uk: '10', us: '11', eu: '43', cm: '29.0' }
                                            ].map((row, i) => (
                                                <tr key={i} style={i % 2 === 0 ? { backgroundColor: 'rgba(0,0,0,0.02)' } : {}}>
                                                    <td>{row.uk}</td>
                                                    <td>{row.us}</td>
                                                    <td>{row.eu}</td>
                                                    <td style={{ fontWeight: '700', color: '#c0392b' }}>{row.cm} cm</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                <div style={styles.instructionSection}>
                                    <h3 style={styles.subTitle}>Creative Measurement Guide</h3>
                                    <div style={styles.guideStep}>
                                        <div style={styles.stepNum}>01</div>
                                        <p style={styles.stepText}>Trace your foot onto paper while standing.</p>
                                    </div>
                                    <div style={styles.guideStep}>
                                        <div style={styles.stepNum}>02</div>
                                        <p style={styles.stepText}>Measure from the longest toe to the heel back.</p>
                                    </div>
                                    <div style={styles.guideStep}>
                                        <div style={styles.stepNum}>03</div>
                                        <p style={styles.stepText}>Refer to the CM column for your perfect fit.</p>
                                    </div>
                                    <div style={styles.premiumImageContainer}>
                                        <img
                                            src="/foot_guide.png"
                                            alt="Foot Measurement Guide"
                                            style={styles.guideImg}
                                        />
                                        <div style={styles.imageOverlay} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* IMAGE ZOOM LIGHTBOX */}
            {showZoom && (
                <div
                    style={zoomStyles.overlay}
                    onClick={() => setShowZoom(false)}
                >
                    <button style={zoomStyles.closeBtn} onClick={() => setShowZoom(false)}>×</button>
                    <img
                        src={displayImage}
                        alt={product.name}
                        style={zoomStyles.zoomedImg}
                        onClick={e => e.stopPropagation()}
                    />
                </div>
            )}
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem',
    },
    centerMsg: {
        textAlign: 'center',
        padding: '5rem',
        fontSize: '1.5rem',
        color: '#7f8c8d',
    },
    breadcrumb: {
        marginBottom: '2rem',
    },
    backLink: {
        textDecoration: 'none',
        color: '#7f8c8d',
        fontSize: '0.9rem',
        fontWeight: '500',
    },
    wrapper: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '4rem',
        backgroundColor: '#fff',
        borderRadius: '8px',
        padding: '2rem',
        boxShadow: '0 5px 20px rgba(0,0,0,0.03)',
    },
    imageSection: {
        flex: '1 1 500px',
    },
    image: {
        width: '100%',
        height: 'auto',
        borderRadius: '4px',
        objectFit: 'cover',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
    },
    infoSection: {
        flex: '1 1 400px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
    },
    category: {
        textTransform: 'uppercase',
        letterSpacing: '2px',
        fontSize: '0.85rem',
        color: '#c0392b',
        marginBottom: '0.5rem',
        fontWeight: '700',
    },
    title: {
        fontSize: '2.5rem',
        color: '#2c3e50',
        marginBottom: '0.5rem',
        lineHeight: '1.2',
    },
    price: {
        fontSize: '1.8rem',
        fontWeight: '300',
        color: '#2c3e50',
        marginBottom: '1.5rem',
    },
    divider: {
        height: '1px',
        backgroundColor: '#eee',
        width: '100%',
        margin: '1rem 0 2rem',
    },
    description: {
        lineHeight: '1.8',
        color: '#666',
        marginBottom: '2.5rem',
        fontSize: '1.05rem',
    },
    selectionArea: {
        marginBottom: '2rem',
    },
    label: {
        fontWeight: 'bold',
        marginBottom: '1rem',
        display: 'block',
        fontSize: '0.9rem',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
    },
    sizes: {
        display: 'flex',
        gap: '0.8rem',
        flexWrap: 'wrap',
    },
    sizeBtn: {
        width: '45px',
        height: '45px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid',
        borderRadius: '50%',
        cursor: 'pointer',
        transition: 'all 0.2s',
        fontSize: '1rem',
    },
    actions: {
        display: 'flex',
        gap: '1rem',
        marginBottom: '2rem',
    },
    addToCartBtn: {
        flex: 1,
        padding: '1.2rem',
        fontSize: '1rem',
        letterSpacing: '1px',
        borderRadius: '4px',
    },
    buyNowBtn: {
        flex: 1,
        padding: '1.2rem',
        fontSize: '1rem',
        letterSpacing: '1px',
        borderRadius: '4px',
        border: 'none',
        color: '#fff',
        cursor: 'pointer',
    },
    wishlistBtn: {
        width: '60px',
        border: '1px solid #ddd',
        backgroundColor: 'transparent',
        borderRadius: '4px',
        fontSize: '1.5rem',
        color: '#c0392b',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    meta: {
        fontSize: '0.9rem',
        color: '#7f8c8d',
        lineHeight: '1.6',
    },
    sizeChartLink: {
        background: 'none',
        border: 'none',
        color: '#c0392b',
        fontWeight: '600',
        textDecoration: 'underline',
        cursor: 'pointer',
        fontSize: '0.85rem',
    },
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
        backdropFilter: 'blur(10px)',
        animation: 'fadeIn 0.4s ease',
    },
    modalContent: {
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        width: '95%',
        maxWidth: '900px',
        maxHeight: '85vh',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        position: 'relative',
        border: '1px solid rgba(255, 255, 255, 0.18)',
        display: 'flex',
        flexDirection: 'column',
    },
    modalHeader: {
        padding: '1.5rem 2.5rem',
        borderBottom: '1px solid rgba(0,0,0,0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)',
    },
    closeBtn: {
        background: '#fff',
        border: 'none',
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        fontSize: '1.5rem',
        cursor: 'pointer',
        color: '#2c3e50',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        transition: 'transform 0.2s',
    },
    modalBody: {
        padding: '2.5rem',
        overflowY: 'auto',
        background: 'transparent',
    },
    guideGrid: {
        display: 'grid',
        gridTemplateColumns: 'minmax(300px, 1fr) 1fr',
        gap: '3rem',
    },
    subTitle: {
        fontSize: '1.2rem',
        color: '#2c3e50',
        marginBottom: '1.5rem',
        fontWeight: '800',
        textTransform: 'uppercase',
        letterSpacing: '2px',
        position: 'relative',
        paddingLeft: '15px',
        borderLeft: '4px solid #c0392b',
    },
    sizeTable: {
        width: '100%',
        borderCollapse: 'collapse',
        fontSize: '0.9rem',
        textAlign: 'center',
    },
    guideStep: {
        display: 'flex',
        gap: '20px',
        alignItems: 'center',
        marginBottom: '1.2rem',
        padding: '1rem',
        backgroundColor: 'rgba(255,255,255,0.5)',
        borderRadius: '12px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.02)',
    },
    stepNum: {
        fontSize: '1.2rem',
        fontWeight: '900',
        color: '#c0392b',
        opacity: '0.3',
    },
    stepText: {
        fontSize: '0.95rem',
        color: '#444',
        margin: 0,
        fontWeight: '500',
    },
    premiumImageContainer: {
        position: 'relative',
        marginTop: '2rem',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    },
    guideImg: {
        width: '100%',
        display: 'block',
        transition: 'transform 0.5s',
    },
    imageOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.05) 100%)',
        pointerEvents: 'none',
    },
    proTip: {
        marginTop: '1.5rem',
        padding: '1rem',
        backgroundColor: '#fff7e6',
        borderRadius: '4px',
        fontSize: '0.9rem',
        color: '#d46b08',
        borderLeft: '4px solid #faad14',
    }
};

const zoomStyles = {
    overlay: {
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.88)',
        zIndex: 3000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'zoom-out',
        animation: 'pageEnter 0.25s ease forwards',
    },
    zoomedImg: {
        maxWidth: '90vw',
        maxHeight: '90vh',
        objectFit: 'contain',
        borderRadius: '8px',
        boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
        animation: 'zoomIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
    },
    closeBtn: {
        position: 'fixed',
        top: '20px',
        right: '24px',
        background: 'rgba(255,255,255,0.12)',
        border: '1px solid rgba(255,255,255,0.2)',
        color: '#fff',
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        fontSize: '1.6rem',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(4px)',
        zIndex: 3001,
        lineHeight: 1,
    },
};

export default ProductDetails;
