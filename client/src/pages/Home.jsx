import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
    const [banners, setBanners] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBanners = async () => {
            try {
                const response = await fetch('/api/banners');
                const data = await response.json();
                setBanners(data);
            } catch (error) {
                console.error('Error fetching banners:', error);
            }
        };
        const fetchCategories = async () => {
            try {
                const [catRes, prodRes] = await Promise.all([
                    axios.get('/api/products/categories'),
                    axios.get('/api/products')
                ]);
                setCategories(catRes.data);
                setProducts(prodRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchBanners();
        fetchCategories();
    }, []);

    // Auto-advance banner carousel every 5 seconds
    useEffect(() => {
        if (banners.length === 0) return;
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
        }, 5000);
        return () => clearInterval(timer);
    }, [banners.length]);

    // Infinite Category Carousel Logic: Auto-rotate every 5 seconds
    useEffect(() => {
        if (categories.length === 0) return;
        const interval = setInterval(() => {
            handleNextCat();
        }, 5000);
        return () => clearInterval(interval);
    }, [categories.length, currentIndex]);

    const handleNextCat = () => {
        if (categories.length === 0) return;
        setIsTransitioning(true);
        setCurrentIndex((prev) => prev + 1);
    };

    const handlePrevCat = () => {
        if (categories.length === 0) return;
        setIsTransitioning(true);
        setCurrentIndex((prev) => (prev - 1 < 0 ? categories.length - 1 : prev - 1));
    };

    const handleTransitionEnd = () => {
        if (currentIndex >= categories.length) {
            setIsTransitioning(false);
            setCurrentIndex(0);
        }
    };

    // Helper to calculate translation
    const getCatTranslation = () => {
        const cardWidth = 240 + 20; // width (240) + gap (20px)
        return -(currentIndex * cardWidth);
    };

    // Helper to get representative product for a category
    const navigateToCategoryProduct = (categoryId) => {
        const categoryProduct = products.find(p => p.CategoryId === categoryId);
        if (categoryProduct) {
            navigate(`/product/${categoryProduct.id}`);
        } else {
            navigate(`/shop?category=${categoryId}`);
        }
    };

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section style={styles.hero}>
                <div style={styles.overlay}></div>
                <div style={styles.heroContent}>
                    <h1 style={styles.heroTitle}>Exquisite <span style={{ color: '#c0392b' }}>Women's</span> Footwear</h1>
                    <p style={styles.heroSubtitle}>Elevate your style with our exclusive collection of Heels, Flats, and more.</p>
                    <Link to="/shop">
                        <button className="btn-primary">Shop Women's Collection</button>
                    </Link>
                </div>
            </section>

            {/* Stats / Value Props */}
            <section style={styles.features}>
                <div className="featureItemhover" style={styles.featureItem}>
                    <h3>Chic Design</h3>
                    <p>Curated styles for the modern woman.</p>
                </div>
                <div className="featureItemhover" style={styles.featureItem}>
                    <h3>Premium Leather</h3>
                    <p>Soft, durable materials for lasting comfort.</p>
                </div>
                <div className="featureItemhover" style={styles.featureItem}>
                    <h3>Perfect Fit</h3>
                    <p>Sizes 4-10 available in all styles.</p>
                </div>
            </section>

            {/* Artistic Middle Advertisement Banners
            {banners.length > 0 && (
                <section style={styles.middleBannerWrapper}>
                    <div style={styles.premiumBannerContainer}>
                        {banners.map((banner, index) => (
                            <div
                                key={banner.id}
                                style={{
                                    ...styles.bannerSlide,
                                    opacity: currentSlide === index ? 1 : 0,
                                    visibility: currentSlide === index ? 'visible' : 'hidden',
                                    transform: currentSlide === index ? 'scale(1)' : 'scale(1.05)',
                                    backgroundColor: banner.bg_color || '#1a1a1a',
                                }}
                            >
                                <div style={{
                                    ...styles.bannerImageMask,
                                    backgroundImage: `url(${banner.image_url})`,
                                }}></div>

                                <div style={styles.artisticContentGrid}>
                                    <div style={styles.textSide}>
                                        <div style={styles.decorativeTag}>
                                            <span>ESTD 2026</span>
                                            <div style={styles.tagLine}></div>
                                            <span>{banner.sale_type || 'EXCLUSIVE'}</span>
                                        </div>

                                        <h2 style={styles.creativeTitle}>
                                            {banner.title}
                                        </h2>

                                        <p style={styles.creativeSubtitle}>
                                            {banner.subtitle}
                                        </p>

                                        <Link to={banner.link || `/product/${banner.productId || ''}`}>
                                            <button style={styles.classicBuyBtn}>
                                                Explore Collection
                                                <div style={styles.btnLine}></div>
                                            </button>
                                        </Link>
                                    </div>

                                    {banner.Product && (
                                        <div style={styles.productSide}>
                                            <div style={styles.floatingProductCard}>
                                                <div style={styles.saleBadge}>
                                                    {banner.discount_tag || 'OFFER'}
                                                </div>
                                                <img
                                                    src={banner.Product.image_url}
                                                    alt={banner.Product.name}
                                                    style={styles.floatingImg}
                                                />
                                                <div style={styles.productDetailsGlass}>
                                                    <h4 style={styles.glassProductName}>{banner.Product.name}</h4>
                                                    <div style={styles.glassPriceRow}>
                                                        <span style={styles.glassNewPrice}>${banner.Product.price}</span>
                                                        <span style={styles.glassOldPrice}>${(banner.Product.price * 1.5).toFixed(0)}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div style={styles.artOverlayLeft}></div>
                                <div style={styles.artOverlayRight}></div>
                            </div>
                        ))}

                        {banners.length > 1 && (
                            <div style={styles.creativeNavWrapper}>
                                <button
                                    style={styles.minimalNavBtn}
                                    onClick={() => setCurrentSlide(prev => prev === 0 ? banners.length - 1 : prev - 1)}
                                >
                                    PREV
                                </button>
                                <div style={styles.navCounter}>
                                    {String(currentSlide + 1).padStart(2, '0')} / {String(banners.length).padStart(2, '0')}
                                </div>
                                <button
                                    style={styles.minimalNavBtn}
                                    onClick={() => setCurrentSlide(prev => prev === banners.length - 1 ? 0 : prev + 1)}
                                >
                                    NEXT
                                </button>
                            </div>
                        )}
                    </div>
                </section>
            )} */}

            {/* Artistic Middle Advertisement Banners */}

            {banners.length > 0 && (

                <section style={styles.middleBannerWrapper}>

                    <div style={styles.premiumBannerContainer}>

                        {banners.map((banner, index) => (
                            <div
                                key={banner.id}
                                style={{
                                    ...styles.bannerSlide,
                                    opacity: currentSlide === index ? 1 : 0,
                                    transform: currentSlide === index ? 'scale(1)' : 'scale(1.05)'
                                }}
                            >

                                <div
                                    style={{
                                        ...styles.bannerBackground,
                                        backgroundImage: `url(${banner.image_url})`
                                    }}
                                ></div>

                                <div style={styles.bannerOverlay}></div>

                                <div style={styles.bannerContent}>

                                    <div style={styles.bannerText}>

                                        <h2 style={styles.bannerTitle}>
                                            {banner.title}
                                        </h2>

                                        <p style={styles.bannerSubtitle}>
                                            {banner.subtitle}
                                        </p>

                                        <Link to={banner.link || `/product/${banner.productId || ''}`}>

                                            <button style={styles.bannerButton}>
                                                Explore Collection
                                            </button>

                                        </Link>

                                    </div>

                                    {banner.Product && (

                                        <div style={styles.productCard}>

                                            <img
                                                src={banner.Product.image_url}
                                                alt={banner.Product.name}
                                                style={styles.productImage}
                                            />

                                            <div style={styles.productInfo}>
                                                <h4>{banner.Product.name}</h4>
                                                <span>${banner.Product.price}</span>
                                            </div>

                                        </div>

                                    )}

                                </div>

                            </div>
                        ))}

                        {banners.length > 1 && (

                            <div style={styles.bannerNav}>

                                <button
                                    style={styles.navBtn}
                                    onClick={() =>
                                        setCurrentSlide(prev =>
                                            prev === 0 ? banners.length - 1 : prev - 1
                                        )
                                    }
                                >

                                    ‹

                                </button>

                                <button
                                    style={styles.navBtn}
                                    onClick={() =>
                                        setCurrentSlide(prev =>
                                            prev === banners.length - 1 ? 0 : prev + 1
                                        )
                                    }
                                >

                                    ›

                                </button>

                            </div>

                        )}

                    </div>
                </section>

            )}


            {/* Premium Category Image Carousel */}
            <section className="section-padding" style={{ paddingBottom: '6rem' }}>
                <h2 style={styles.sectionTitle}>Shop By Category</h2>
                <div className="category-carousel-wrapper">
                    <div className="category-carousel-container">
                        <div
                            className="carousel-track"
                            style={{
                                transform: `translateX(${getCatTranslation()}px)`,
                                transition: isTransitioning ? 'transform 0.3s ease' : 'none'
                            }}
                            onTransitionEnd={handleTransitionEnd}
                        >
                            {categories.map((cat) => (
                                <div
                                    key={cat.id}
                                    className="category-image-card"
                                    onClick={() => navigateToCategoryProduct(cat.id)}
                                >
                                    <img src={cat.image_url} alt={cat.name} />
                                    <div className="category-card-overlay">
                                        <span className="category-card-name">{cat.name}</span>
                                    </div>
                                </div>
                            ))}
                            {/* Clones for infinite look */}
                            {categories.map((cat) => (
                                <div
                                    key={`clone-${cat.id}`}
                                    className="category-image-card"
                                    onClick={() => navigateToCategoryProduct(cat.id)}
                                >
                                    <img src={cat.image_url} alt={cat.name} />
                                    <div className="category-card-overlay">
                                        <span className="category-card-name">{cat.name}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

// const styles = {



//     // -------------------------------------
//     premiumBannerContainer: {
//         position: 'relative',
//         width: '100%',
//         height: '600px',
//         overflow: 'hidden',
//         backgroundColor: '#000',
//         borderRadius: '0',
//     },
//     middleBannerWrapper: {
//         padding: '0',
//         maxWidth: '100%',
//         margin: '4rem 0',
//     },
//     bannerSlide: {
//         position: 'absolute',
//         top: 0,
//         left: 0,
//         width: '100%',
//         height: '100%',
//         display: 'flex',
//         alignItems: 'center',
//         padding: '0 8%',
//         transition: 'opacity 1.2s ease, transform 1.2s ease',
//         zIndex: 1
//     },
//     bannerImageMask: {
//         position: 'absolute',
//         top: 0,
//         right: 0,
//         width: '60%',
//         height: '100%',
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         opacity: 0.6,
//         zIndex: 1,
//         maskImage: 'linear-gradient(to left, black 40%, transparent 100%)',
//         WebkitMaskImage: 'linear-gradient(to left, black 40%, transparent 100%)',
//     },
//     artisticContentGrid: {
//         display: 'grid',
//         gridTemplateColumns: '1.2fr 1fr',
//         alignItems: 'center',
//         width: '100%',
//         zIndex: 10,
//         gap: '2rem'
//     },
//     textSide: {
//         textAlign: 'left',
//         color: 'white',
//     },
//     decorativeTag: {
//         display: 'flex',
//         alignItems: 'center',
//         gap: '20px',
//         fontSize: '0.7rem',
//         letterSpacing: '5px',
//         fontWeight: '300',
//         marginBottom: '2rem',
//         opacity: 0.8
//     },
//     tagLine: {
//         width: '40px',
//         height: '1px',
//         backgroundColor: 'rgba(255,255,255,0.4)'
//     },
//     creativeTitle: {
//         fontSize: '5.5rem',
//         fontWeight: '700',
//         lineHeight: '0.9',
//         fontFamily: '"Playfair Display", serif',
//         marginBottom: '2rem',
//         letterSpacing: '-2px'
//     },
//     creativeSubtitle: {
//         fontSize: '1.2rem',
//         opacity: 0.8,
//         maxWidth: '400px',
//         lineHeight: '1.6',
//         marginBottom: '3rem',
//         fontFamily: '"Inter", sans-serif',
//         fontWeight: '300'
//     },
//     productSide: {
//         display: 'flex',
//         justifyContent: 'center',
//         position: 'relative'
//     },
//     floatingProductCard: {
//         position: 'relative',
//         width: '320px',
//         height: '420px',
//         padding: '2rem',
//         backgroundColor: 'rgba(255,255,255,0.03)',
//         backdropFilter: 'blur(20px)',
//         border: '1px solid rgba(255,255,255,0.1)',
//         borderRadius: '20px',
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//         justifyContent: 'space-between',
//         boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
//         overflow: 'hidden'
//     },
//     saleBadge: {
//         position: 'absolute',
//         top: '20px',
//         right: '20px',
//         backgroundColor: '#fff',
//         color: '#000',
//         padding: '5px 12px',
//         borderRadius: '50px',
//         fontSize: '0.7rem',
//         fontWeight: '900'
//     },
//     floatingImg: {
//         width: '90%',
//         height: '60%',
//         objectFit: 'contain',
//         filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.4))'
//     },
//     productDetailsGlass: {
//         width: '100%',
//         textAlign: 'center'
//     },
//     glassProductName: {
//         fontSize: '1.1rem',
//         margin: '0 0 10px 0',
//         fontWeight: '400',
//         letterSpacing: '1px'
//     },
//     glassPriceRow: {
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         gap: '15px'
//     },
//     glassNewPrice: {
//         fontSize: '1.5rem',
//         fontWeight: '700',
//         color: '#fff'
//     },
//     glassOldPrice: {
//         fontSize: '1rem',
//         textDecoration: 'line-through',
//         opacity: 0.4
//     },
//     classicBuyBtn: {
//         position: 'relative',
//         backgroundColor: 'transparent',
//         color: 'white',
//         border: 'none',
//         padding: '1rem 0',
//         fontSize: '0.9rem',
//         fontWeight: '500',
//         letterSpacing: '3px',
//         textTransform: 'uppercase',
//         cursor: 'pointer',
//         display: 'inline-block'
//     },
//     btnLine: {
//         position: 'absolute',
//         bottom: '0',
//         left: '0',
//         width: '30%',
//         height: '2px',
//         backgroundColor: 'white',
//         transition: 'width 0.3s ease'
//     },
//     creativeNavWrapper: {
//         position: 'absolute',
//         bottom: '50px',
//         left: '8%',
//         display: 'flex',
//         alignItems: 'center',
//         gap: '30px',
//         zIndex: 20,
//         color: 'white',
//         fontSize: '0.7rem',
//         letterSpacing: '4px'
//     },
//     minimalNavBtn: {
//         backgroundColor: 'transparent',
//         border: 'none',
//         color: 'white',
//         cursor: 'pointer',
//         opacity: 0.5,
//         transition: 'opacity 0.3s'
//     },
//     navCounter: {
//         fontWeight: '300',
//         opacity: 0.8
//     },
//     artOverlayLeft: {
//         position: 'absolute',
//         top: 0,
//         left: 0,
//         width: '100%',
//         height: '100%',
//         background: 'linear-gradient(to right, #000 5%, transparent 60%)',
//         zIndex: 2,
//         pointerEvents: 'none'
//     },
//     artOverlayRight: {
//         position: 'absolute',
//         bottom: '100px',
//         right: '50px',
//         width: '200px',
//         height: '200px',
//         border: '1px solid rgba(255,255,255,0.05)',
//         zIndex: 1,
//         pointerEvents: 'none'
//     },
//     hero: {
//         height: '80vh',
//         backgroundImage: 'url("https://www.shutterstock.com/image-photo/woman-shoes-banner-high-heels-260nw-1553610986.jpg")',
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundPositionY: '30%',
//         position: 'relative',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         textAlign: 'center',
//     },
//     overlay: {
//         position: 'absolute',
//         top: 0,
//         left: 0,
//         right: 0,
//         bottom: 0,
//         backgroundColor: 'rgba(44, 62, 80, 0.3)',
//     },
//     heroContent: {
//         position: 'relative',
//         zIndex: 2,
//         color: 'white',
//         maxWidth: '800px',
//         padding: '2rem',
//     },
//     heroTitle: {
//         fontSize: '4.5rem',
//         color: '#fff',
//         marginBottom: '1rem',
//         textShadow: '0 2px 4px rgba(0,0,0,0.3)',
//         fontWeight: 700,
//         fontFamily: '"Playfair Display", serif',
//     },
//     heroSubtitle: {
//         fontSize: '1.5rem',
//         marginBottom: '2.5rem',
//         opacity: 1,
//         fontWeight: 400,
//         textShadow: '0 1px 2px rgba(0,0,0,0.3)',
//     },
//     features: {
//         display: 'flex',
//         flexWrap: 'wrap',
//         justifyContent: 'space-around',
//         padding: '4rem 2rem',
//         backgroundColor: '#fff',
//         marginTop: '-4rem',
//         position: 'relative',
//         zIndex: 3,
//         maxWidth: '1200px',
//         marginLeft: 'auto',
//         marginRight: 'auto',
//         boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
//         borderRadius: '4px',
//     },
//     featureItem: {
//         flex: '1',
//         minWidth: '250px',
//         textAlign: 'center',
//         padding: '2rem',
//         margin: '0.5rem',
//         border: '#636369 1px solid'
//     },
//     sectionTitle: {
//         textAlign: 'center',
//         fontSize: '2.5rem',
//         marginBottom: '3rem',
//         position: 'relative',
//         fontFamily: '"Playfair Display", serif',
//     },
// };

const styles = {

    // ---------------- BANNER SECTION ----------------

    middleBannerWrapper: {
        margin: '5rem 0',
        width: '100%'
    },

    premiumBannerContainer: {
        position: 'relative',
        width: '100%',
        height: '520px',
        overflow: 'hidden'
    },

    bannerSlide: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        transition: 'all 1s ease'
    },

    bannerBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
    },

    bannerOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(90deg, rgba(0,0,0,0.75), transparent)'
    },

    bannerContent: {
        position: 'relative',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 8%',
        width: '100%',
        color: '#fff'
    },

    bannerText: {
        maxWidth: '420px'
    },

    bannerTitle: {
        fontSize: '3.5rem',
        fontFamily: 'Playfair Display, serif',
        marginBottom: '20px'
    },

    bannerSubtitle: {
        fontSize: '1.2rem',
        marginBottom: '25px',
        lineHeight: '1.5'
    },

    bannerButton: {
        background: '#c0392b',
        border: 'none',
        padding: '12px 30px',
        borderRadius: '30px',
        color: '#fff',
        cursor: 'pointer',
        fontSize: '16px'
    },

    productCard: {
        width: '260px',
        background: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        padding: '20px',
        textAlign: 'center',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
    },

    productImage: {
        width: '100%',
        height: '180px',
        objectFit: 'contain'
    },

    productInfo: {
        marginTop: '10px',
        color: '#fff'
    },

    bannerNav: {
        position: 'absolute',
        bottom: '30px',
        right: '40px',
        display: 'flex',
        gap: '10px'
    },

    navBtn: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        border: 'none',
        background: 'rgba(255,255,255,0.4)',
        color: '#fff',
        fontSize: '20px',
        cursor: 'pointer'
    },


    // ---------------- HERO SECTION ----------------

    hero: {
        height: '80vh',
        backgroundImage: 'url("https://www.shutterstock.com/image-photo/woman-shoes-banner-high-heels-260nw-1553610986.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundPositionY: '30%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center'
    },

    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(44, 62, 80, 0.3)'
    },

    heroContent: {
        position: 'relative',
        zIndex: 2,
        color: 'white',
        maxWidth: '800px',
        padding: '2rem'
    },

    heroTitle: {
        fontSize: '4.5rem',
        color: '#fff',
        marginBottom: '1rem',
        textShadow: '0 2px 4px rgba(0,0,0,0.3)',
        fontWeight: 700,
        fontFamily: 'Playfair Display, serif'
    },

    heroSubtitle: {
        fontSize: '1.5rem',
        marginBottom: '2.5rem',
        opacity: 1,
        fontWeight: 400,
        textShadow: '0 1px 2px rgba(0,0,0,0.3)'
    },


    // ---------------- FEATURES SECTION ----------------

    features: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
        padding: '4rem 2rem',
        backgroundColor: '#fff',
        marginTop: '-4rem',
        position: 'relative',
        zIndex: 3,
        maxWidth: '1200px',
        marginLeft: 'auto',
        marginRight: 'auto',
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
        borderRadius: '4px'
    },

    featureItem: {
        flex: '1',
        minWidth: '250px',
        textAlign: 'center',
        padding: '2rem',
        margin: '0.5rem',
        border: '#636369 1px solid'
    },


    // ---------------- SECTION TITLE ----------------

    sectionTitle: {
        textAlign: 'center',
        fontSize: '2.5rem',
        marginBottom: '3rem',
        position: 'relative',
        fontFamily: 'Playfair Display, serif'
    }

};

export default Home;
