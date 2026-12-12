import React, { Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginForm from './components/LoginForm';

const RemoteProductList = React.lazy(() => import('products_mfe/ProductList'));
const RemoteCart = React.lazy(() => import('cart_mfe/Cart'));

function MainContent() {
    const { token, username, logout } = useAuth();

    if (!token) {
        return <LoginForm />;
    }

    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#e9ecef', padding: '10px 20px', borderRadius: '6px', marginBottom: '20px' }}>
                <span>Hi, <strong>{username}</strong>! You are successfully logged in.</span>
                <button onClick={logout} style={{ padding: '5px 10px', background: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Logout
                </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                <main>
                    <Suspense fallback={<div style={{ padding: '20px' }}>⏳ Загрузка каталога...</div>}>
                        <RemoteProductList />
                    </Suspense>
                </main>

                <aside>
                    <Suspense fallback={<div style={{ padding: '20px' }}>⏳ Загрузка корзины...</div>}>
                        <RemoteCart />
                    </Suspense>
                </aside>
            </div>
        </>
    );
}

function App() {
    return (
        <AuthProvider>
            <div style={{ fontFamily: 'sans-serif', maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
                <header style={{ borderBottom: '2px solid #333', paddingBottom: '10px', marginBottom: '20px' }}>
                    <h1 style={{ color: '#333', margin: 0 }}>🏛️ Host Shell Container (React 19)</h1>
                    <p style={{ color: '#666', margin: '5px 0 0 0' }}>Monorepo MFE Architecture with JWT</p>
                </header>
                <MainContent />
            </div>
        </AuthProvider>
    );
}

const rootElement = document.getElementById('root');

if (rootElement) {
    const root = createRoot(rootElement);

    root.render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
}