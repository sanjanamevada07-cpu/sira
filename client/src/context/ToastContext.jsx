import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const showToast = useCallback((message, type = 'success') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);

        // Auto remove after 3 seconds
        setTimeout(() => {
            setToasts(prev => prev.filter(toast => toast.id !== id));
        }, 3000);
    }, []);

    const removeToast = (id) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div style={styles.toastContainer}>
                {toasts.map(toast => (
                    <div
                        key={toast.id}
                        style={{
                            ...styles.toast,
                            backgroundColor: toast.type === 'error' ? '#e74c3c' : '#2c3e50',
                        }}
                        className="animate-slide-up"
                    >
                        <span style={styles.icon}>
                            {toast.type === 'success' ? '✓' : toast.type === 'error' ? '✕' : 'ℹ'}
                        </span>
                        <span style={styles.message}>{toast.message}</span>
                        <button onClick={() => removeToast(toast.id)} style={styles.closeBtn}>×</button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};

const styles = {
    toastContainer: {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
    },
    toast: {
        minWidth: '300px',
        padding: '16px 20px',
        borderRadius: '8px',
        color: '#fff',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        fontSize: '0.95rem',
        fontWeight: '500',
        animation: 'slideUp 0.3s ease-out',
    },
    icon: {
        fontSize: '1.2rem',
        fontWeight: 'bold',
    },
    message: {
        flex: 1,
    },
    closeBtn: {
        background: 'none',
        border: 'none',
        color: 'rgba(255,255,255,0.8)',
        fontSize: '1.2rem',
        cursor: 'pointer',
        padding: '0 4px',
    }
};

// Add this animation to your global CSS or styles
const globalStyles = `
@keyframes slideUp {
    from { transform: translateY(100%); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
}
`;

const styleSheet = document.createElement("style");
styleSheet.innerText = globalStyles;
document.head.appendChild(styleSheet);
