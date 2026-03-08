import React from 'react';

const About = () => {
    return (
        <div>
            {/* Hero Section */}
            <section style={styles.hero}>
                <div style={styles.heroContent}>
                    <h1 style={styles.title}>Our Story</h1>
                    <p style={styles.subtitle}>Walking with grace</p>
                </div>
            </section>


            {/* Content Section */}
            <section className="section-padding">
                <div style={styles.container}>
                    <div style={styles.textBlock}>
                        <h2 style={styles.heading}>The SIRA Philosophy</h2>
                        <p style={styles.paragraph}>
                            At SIRA.com, we believe that footwear is the foundation of confidence.
                            Founded with a passion for classic elegance and modern comfort, our mission is to empower women to step boldly into every moment of their lives.
                        </p>
                        <p style={styles.paragraph}>
                            Each pair of shoes is a masterpiece of craftsmanship, designed not just to be worn, but to be experienced.
                            From the boardroom to the ballroom, SIRA footwear is the silent partner to your success and style.
                        </p>
                    </div>
                    <div style={styles.imageBlock}>
                        <img
                            src="https://slaybabe.in/cdn/shop/files/65977EEE-7E0E-4654-990F-42E637D2E655_1800x1800_d14eb7db-2633-4f4c-b080-4b17d21e5878.webp?v=1749640879&width=1445"
                            alt="Craftsmanship"
                            style={styles.image}
                        />
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section style={styles.valuesSection}>
                <div className="section-padding">
                    <h2 style={{ ...styles.heading, textAlign: 'center', color: 'white' }}>Why SIRA?</h2>
                    <div style={styles.grid}>
                        <div style={styles.valueCard}>
                            <h3>Artisanal Quality</h3>
                            <p>Hand-finished details and premium materials define every collection.</p>
                        </div>
                        <div style={styles.valueCard}>
                            <h3>Timeless Style</h3>
                            <p>Designs that transcend seasons and trends.</p>
                        </div>
                        <div style={styles.valueCard}>
                            <h3>Uncompromised Comfort</h3>
                            <p>Because beauty should never be painful.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

const styles = {
    hero: {
        padding: '6rem 2rem',
        backgroundColor: '#f8f9fa',
        textAlign: 'center',
        marginBottom: '2rem',
    },
    title: {
        fontSize: '3.5rem',
        color: '#2c3e50',
        marginBottom: '1rem',
    },
    subtitle: {
        fontSize: '1.2rem',
        color: '#7f8c8d',
        fontStyle: 'italic',
    },
    container: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '4rem',
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto',
    },
    textBlock: {
        flex: 1,
        minWidth: '300px',
    },
    imageBlock: {
        flex: 1,
        minWidth: '300px',
    },
    image: {
        width: '100%',
        borderRadius: '8px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    },
    heading: {
        fontSize: '2.5rem',
        marginBottom: '2rem',
        color: '#2c3e50',
    },
    paragraph: {
        fontSize: '1.1rem',
        lineHeight: '1.8',
        color: '#555',
        marginBottom: '1.5rem',
    },
    valuesSection: {
        backgroundColor: '#2c3e50',
        color: 'white',
        marginTop: '4rem',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem',
        marginTop: '3rem',
    },
    valueCard: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        padding: '2rem',
        borderRadius: '4px',
        textAlign: 'center',
    }
};

export default About;
