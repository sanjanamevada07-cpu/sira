import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { name, email, password } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        console.log('Registering user:', { name, email });
        try {
            const res = await axios.post('/api/auth/register', { name, email, password });
            console.log('Registration success:', res.data);

            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));

            // Dispatch event for Navbar to update immediately
            window.dispatchEvent(new Event('userUpdated'));

            navigate('/');
        } catch (err) {
            console.error('Registration failed:', err.response || err);
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        }
    };

    return (
        <div style={styles.bg}>
            <div className="animate-fade-in" style={styles.card}>
                <div style={styles.header}>
                    <h2 style={styles.title}>Join SIRA</h2>
                    <p style={styles.subtitle}>Create your profile to start shopping</p>
                </div>

                {error && <div style={styles.error}>{error}</div>}

                <form onSubmit={onSubmit} style={styles.form}>
                    <div style={styles.group}>
                        <label style={styles.label}>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={name}
                            onChange={onChange}
                            required
                            style={styles.input}
                            placeholder="Jane Doe"
                        />
                    </div>
                    <div style={styles.group}>
                        <label style={styles.label}>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={onChange}
                            required
                            style={styles.input}
                            placeholder="lalo@gmail.com "
                        />
                    </div>
                    <div style={styles.group}>
                        <label style={styles.label}>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={password}
                            onChange={onChange}
                            required
                            style={styles.input}
                            placeholder="••••••••"
                        />
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                        Create Account
                    </button>
                </form>

                <div style={styles.footer}>
                    <p>Already have an account? <Link to="/login" style={styles.link}>Sign In</Link></p>
                </div>
            </div>
        </div>
    );
};

const styles = {
    bg: {
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f8f9fa',
        padding: '2rem',
    },
    card: {
        maxWidth: '450px',
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: '12px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
        padding: '3rem',
    },
    header: {
        textAlign: 'center',
        marginBottom: '2.5rem',
    },
    title: {
        fontSize: '2rem',
        color: '#2c3e50',
        marginBottom: '0.5rem',
    },
    subtitle: {
        color: '#7f8c8d',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
    },
    group: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    },
    label: {
        fontWeight: 'bold',
        color: '#34495e',
        fontSize: '0.9rem',
        marginLeft: '5px',
    },
    input: {
        padding: '1rem',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '1rem',
        backgroundColor: '#fcfcfc',
        transition: 'border-color 0.3s',
    },
    error: {
        backgroundColor: '#ffebee',
        color: '#c62828',
        padding: '1rem',
        borderRadius: '8px',
        textAlign: 'center',
        marginBottom: '1.5rem',
        border: '1px solid #ef9a9a',
    },
    footer: {
        textAlign: 'center',
        marginTop: '2rem',
        paddingTop: '1.5rem',
        borderTop: '1px solid #f0f0f0',
        color: '#7f8c8d',
    },
    link: {
        color: '#c0392b',
        fontWeight: 'bold',
        textDecoration: 'none',
    }
};

export default Register;
