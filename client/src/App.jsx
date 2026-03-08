import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import ProductDetails from './pages/ProductDetails';

import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import Gallery from './pages/Gallery';
import Checkout from './pages/Checkout';
import OrderTracking from './pages/OrderTracking';
import { ToastProvider } from './context/ToastContext';

function AnimatedRoutes() {
    const location = useLocation();

    return (
        // <div key={location.pathname} className="page-transition" style={{ flex: 1 }}>
        <div
            key={location.pathname}
            className="page-transition"
            style={{
                flex: 1,
                display: "block",
                width: "100%"
            }}
        >
            <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order-tracking/:id" element={<OrderTracking />} />
                <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
        </div>
    );
}

function App() {
    return (
        <ToastProvider>
            <div className="app-container">
                <ScrollToTop />
                <Navbar />
                <AnimatedRoutes />
                <Footer />
            </div>
        </ToastProvider>
    );
}

export default App;
