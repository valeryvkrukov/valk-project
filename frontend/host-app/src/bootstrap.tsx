import React, { Suspense } from 'react';
import { createRoot } from 'react-dom/client';

const RemoteProductList = React.lazy(() => import('products_mfe/ProductList'));

function App() {
    return (
        <div style={{ fontFamily: 'sans-serif', maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
            <header style={{ borderBottom: '2px solid #333', paddingBottom: '10px', marginBottom: '20px' }}>
                <h1 style={{ color: '#333', margin: 0 }}>Host Shell Container (React 19)</h1>
                <p style={{ color: '#666', margin: '5px 0 0 0' }}>Monorepo MFE Architecture</p>
            </header>
            <main>
                {/* Wrap remote component in Suspense for displaying loading state */}
                <Suspense fallback={
                    <div style={{ padding: '20px', background: '#eee', borderRadius: '8px', color: '#555' }}>
                        Loading remote module Products MFE from port 3001...
                    </div>
                }>
                    <RemoteProductList />
                </Suspense>
            </main>
        </div>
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