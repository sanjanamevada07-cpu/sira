import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useToast } from '../context/ToastContext';

const Profile = () => {
    const { showToast } = useToast();
    const [user, setUser] = useState({
        name: '',
        email: '',
        profile_picture: '',
        phone: '',
        address: '',
        pincode: ''
    });
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        // Load user from local storage initially
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (storedUser) {
            const avatarFallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(storedUser.name || 'User')}&background=random&color=fff&size=128`;
            setUser({
                name: storedUser.name || '',
                email: storedUser.email || '',
                profile_picture: storedUser.profile_picture || avatarFallback,
                phone: storedUser.phone || '',
                address: storedUser.address || '',
                pincode: storedUser.pincode || ''
            });
            setLoading(false);
        }
    }, []);

    const onChange = e => setUser({ ...user, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    'x-auth-token': token,
                    'Content-Type': 'application/json'
                }
            };

            const res = await axios.put('/api/auth/profile', user, config);

            // Update local storage
            localStorage.setItem('user', JSON.stringify(res.data));

            // Dispatch event related to storage updates if needed, 
            // but for Navbar update we might need a custom event or context.
            // For now, simpler to reload or dispatch 'userUpdated'.
            window.dispatchEvent(new Event('userUpdated'));

            showToast('Profile Updated Successfully!', 'success');
        } catch (err) {
            console.error(err);
            showToast('Error updating profile', 'error');
        }
    };

    const uploadFileHandler = async (e) => {
        const file = e.target.files[0];
        const formData = new FormData();
        formData.append('image', file);
        setUploading(true);

        try {
            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            };

            const { data } = await axios.post('http://localhost:5000/api/upload', formData, config);

            setUser({ ...user, profile_picture: `http://localhost:5000${data.filePath}` });
            setUploading(false);
            showToast('Image uploaded! Click Save to apply.', 'success');
        } catch (error) {
            console.error(error);
            setUploading(false);
            showToast('Image upload failed', 'error');
        }
    };

    return (
        <div style={styles.container}>
            <div className="animate-fade-in" style={styles.card}>
                <h1 style={styles.title}>My Profile</h1>

                <div style={styles.avatarSection}>
                    <img
                        src={user.profile_picture || 'https://via.placeholder.com/150'}
                        alt="Profile"
                        style={styles.avatar}
                    />
                </div>

                <div style={{ ...styles.group, alignItems: 'center', marginBottom: '2rem' }}>
                    <label style={{ ...styles.btn, backgroundColor: '#3498db', cursor: 'pointer', display: 'inline-block', width: 'auto' }}>
                        {uploading ? 'Uploading...' : 'Upload New Picture'}
                        <input type="file" onChange={uploadFileHandler} style={{ display: 'none' }} />
                    </label>
                </div>

                <form onSubmit={onSubmit} style={styles.form}>
                    <div style={styles.group}>
                        <label style={styles.label}>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={user.name}
                            onChange={onChange}
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.group}>
                        <label style={styles.label}>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={user.email}
                            onChange={onChange}
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.group}>
                        <label style={styles.label}>Mobile Number</label>
                        <input
                            type="text"
                            name="phone"
                            value={user.phone}
                            onChange={onChange}
                            placeholder="e.g. +91 9876543210"
                            style={styles.input}
                        />
                    </div>

                    <button type="submit" style={styles.btn}>Save Changes</button>
                </form>
            </div>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '800px',
        margin: '3rem auto',
        padding: '0 2rem',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: '12px',
        padding: '3rem',
        boxShadow: '0 5px 20px rgba(0,0,0,0.05)',
    },
    title: {
        color: '#2c3e50',
        marginBottom: '2rem',
        textAlign: 'center',
    },
    avatarSection: {
        display: 'flex',
        justifyContent: 'center',
        marginBottom: '2rem',
    },
    avatar: {
        width: '120px',
        height: '120px',
        borderRadius: '50%',
        objectFit: 'cover',
        border: '4px solid #f0f0f0',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        maxWidth: '500px',
        margin: '0 auto',
    },
    group: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    },
    label: {
        fontWeight: 'bold',
        color: '#7f8c8d',
        fontSize: '0.9rem',
    },
    input: {
        padding: '1rem',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '1rem',
    },
    btn: {
        padding: '1rem',
        backgroundColor: '#2c3e50',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '1rem',
        fontWeight: 'bold',
        marginTop: '1rem',
    }
};

export default Profile;
