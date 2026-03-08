import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';

const AdminDashboard = () => {
    const { showToast } = useToast();
    const [products, setProducts] = useState([]);
    const [users, setUsers] = useState([]);
    const [banners, setBanners] = useState([]);
    const [showUsers, setShowUsers] = useState(false);
    const [showBanners, setShowBanners] = useState(false);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        categoryId: '1', // Default to Heels
        size_range: '4-10',
        image_url: '',
        stock: 50
    });
    const [bannerData, setBannerData] = useState({
        title: '',
        subtitle: '',
        image_url: '',
        link: '/shop',
        bg_color: '#2c3e50',
        productId: '',
        discount_tag: '',
        sale_type: ''
    });
    const navigate = useNavigate();

    useEffect(() => {
        // Check admin role
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (!user || user.role !== 'admin') {
            showToast('Access Denied: Admins Only', 'error');
            navigate('/');
            return;
        }
        fetchProducts();
        fetchUsers();
        fetchBanners();
    }, [navigate, showToast]);

    const fetchProducts = async () => {
        try {
            const res = await axios.get('/api/products');
            setProducts(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/auth/users', { headers: { 'x-auth-token': token } });
            setUsers(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchBanners = async () => {
        try {
            const res = await axios.get('/api/banners');
            setBanners(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const onBannerChange = e => setBannerData({ ...bannerData, [e.target.name]: e.target.value });

    const onBannerSubmit = async e => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    'x-auth-token': token,
                    'Content-Type': 'application/json'
                }
            };
            await axios.post('/api/banners', bannerData, config);
            showToast('Banner Added!', 'success');
            fetchBanners();
            setBannerData({
                title: '', subtitle: '', image_url: '', link: '/shop', bg_color: '#2c3e50',
                productId: '', discount_tag: '', sale_type: ''
            });
        } catch (err) {
            console.error(err);
            showToast('Error adding banner', 'error');
        }
    };

    const deleteBanner = async (id) => {
        if (!window.confirm('Delete this banner?')) return;
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'x-auth-token': token } };
            await axios.delete(`/api/banners/${id}`, config);
            showToast('Banner Deleted', 'success');
            fetchBanners();
        } catch (err) {
            console.error(err);
            showToast('Error deleting banner', 'error');
        }
    };

    const deleteUser = async (id) => {
        if (!window.confirm('Are you sure you want to remove this user?')) return;
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'x-auth-token': token } };
            await axios.delete(`/api/auth/users/${id}`, config);
            showToast('User Removed', 'success');
            fetchUsers();
        } catch (err) {
            console.error(err);
            showToast('Error removing user', 'error');
        }
    };

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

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
            await axios.post('/api/products', formData, config);
            showToast('Product Added!', 'success');
            fetchProducts(); // Refresh list
            setFormData({
                name: '', description: '', price: '', categoryId: '1', size_range: '4-10', image_url: '', stock: 50
            });
        } catch (err) {
            console.error(err);
            showToast('Error adding product', 'error');
        }
    };

    const deleteProduct = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { 'x-auth-token': token } };
            await axios.delete(`/api/products/${id}`, config);
            showToast('Product Deleted', 'success');
            fetchProducts();
        } catch (err) {
            console.error(err);
            showToast('Error deleting product', 'error');
        }
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Admin Dashboard</h1>

            <div style={styles.section}>
                <h2>Add New Product</h2>
                <form onSubmit={onSubmit} style={styles.form}>
                    <input type="text" name="name" placeholder="Name" value={formData.name} onChange={onChange} required style={styles.input} />
                    <input type="text" name="description" placeholder="Description" value={formData.description} onChange={onChange} required style={styles.input} />
                    <input type="number" name="price" placeholder="Price" value={formData.price} onChange={onChange} required style={styles.input} />
                    <select name="categoryId" value={formData.categoryId} onChange={onChange} style={styles.input}>
                        {/* Hardcoded categories logic for simplicity, should come from API */}
                        <option value="10">Heels</option>
                        <option value="11">Flats</option>
                        <option value="12">Mary Jane</option>
                        <option value="13">Slides</option>
                        <option value="14">Jutti</option>
                        <option value="15">Boots</option>
                        <option value="16">Loafers</option>
                        <option value="17">High Heels</option>
                        <option value="18">Wedges</option>
                        <option value="19">Sneakers</option>
                        <option value="20">Sandals</option>
                    </select>
                    <input type="text" name="image_url" placeholder="Image URL" value={formData.image_url} onChange={onChange} required style={styles.input} />
                    <button type="submit" style={styles.button}>Add Product</button>
                </form>
            </div>

            <div style={styles.section}>
                <h2>Manage Products</h2>
                {loading ? <p style={{ textAlign: 'center', padding: '2rem' }}>Loading inventory...</p> : (
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Category</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(product => (
                                <tr key={product.id}>
                                    <td>{product.id}</td>
                                    <td>{product.name}</td>
                                    <td>${product.price}</td>
                                    <td>{product.Category?.name}</td>
                                    <td>
                                        <button onClick={() => deleteProduct(product.id)} style={styles.deleteBtn}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
                {!loading && products.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '2rem', color: '#7f8c8d' }}>
                        No products found. Add one above!
                    </div>
                )}
            </div>

            <div style={styles.section}>
                <h2>Manage Advertisement Banners</h2>
                <form onSubmit={onBannerSubmit} style={styles.form}>
                    <input type="text" name="title" placeholder="Banner Title" value={bannerData.title} onChange={onBannerChange} style={styles.input} />
                    <input type="text" name="subtitle" placeholder="Subtitle/Offer" value={bannerData.subtitle} onChange={onBannerChange} style={styles.input} />
                    <input type="text" name="image_url" placeholder="Image URL" value={bannerData.image_url} onChange={onBannerChange} required style={styles.input} />
                    <input type="text" name="link" placeholder="Link (e.g. /shop)" value={bannerData.link} onChange={onBannerChange} style={styles.input} />
                    <select name="productId" value={bannerData.productId} onChange={onBannerChange} style={styles.input}>
                        <option value="">-- Link to Product (Optional) --</option>
                        {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                    <input type="text" name="discount_tag" placeholder="Discount Tag (e.g. 50% OFF)" value={bannerData.discount_tag} onChange={onBannerChange} style={styles.input} />
                    <input type="text" name="sale_type" placeholder="Sale Type (e.g. FESTIVAL)" value={bannerData.sale_type} onChange={onBannerChange} style={styles.input} />
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '0.9rem' }}>BG Color:</span>
                        <input type="color" name="bg_color" value={bannerData.bg_color} onChange={onBannerChange} style={{ ...styles.input, height: '45px', padding: '5px', flex: 1 }} />
                    </div>
                    <button type="submit" style={styles.button}>Add Premium Banner</button>
                </form>

                <div style={{ marginTop: '2rem' }}>
                    <button onClick={() => setShowBanners(!showBanners)} style={styles.toggleBtn}>
                        {showBanners ? 'Hide Active Banners' : 'Show Active Banners'}
                    </button>
                    {showBanners && (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                            {banners.map(banner => (
                                <div key={banner.id} style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px', position: 'relative' }}>
                                    <img src={banner.image_url} alt={banner.title} style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '4px' }} />
                                    <h4 style={{ margin: '0.5rem 0' }}>{banner.title}</h4>
                                    <p style={{ fontSize: '0.9rem', color: '#666' }}>{banner.subtitle}</p>
                                    <button onClick={() => deleteBanner(banner.id)} style={{ ...styles.deleteBtn, width: '100%', marginTop: '0.5rem' }}>Delete</button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div style={styles.section}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2>Manage Users</h2>
                    <button
                        onClick={() => setShowUsers(!showUsers)}
                        style={styles.toggleBtn}
                    >
                        {showUsers ? 'Hide Users' : 'Show Users'}
                    </button>
                </div>

                {showUsers && (
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.role}</td>
                                    <td>
                                        {user.role !== 'admin' && (
                                            <button onClick={() => deleteUser(user.id)} style={styles.deleteBtn}>Remove</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '2rem auto',
        padding: '2rem',
    },
    title: {
        color: '#2c3e50',
        marginBottom: '2rem',
    },
    section: {
        marginBottom: '3rem',
        backgroundColor: '#fff',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
    },
    form: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginTop: '1rem',
    },
    input: {
        padding: '0.8rem',
        borderRadius: '4px',
        border: '1px solid #ddd',
    },
    button: {
        padding: '0.8rem',
        backgroundColor: '#2c3e50',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        marginTop: '1rem',
    },
    deleteBtn: {
        backgroundColor: 'red',
        color: 'white',
        border: 'none',
        padding: '0.5rem',
        cursor: 'pointer',
        borderRadius: '4px',
    },
    toggleBtn: {
        backgroundColor: '#3498db',
        color: 'white',
        border: 'none',
        padding: '0.5rem 1rem',
        cursor: 'pointer',
        borderRadius: '4px',
        fontSize: '0.9rem',
    }
};

export default AdminDashboard;
