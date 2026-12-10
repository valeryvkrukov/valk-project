import React from 'react';
import { createRoot } from 'react-dom/client';
import ProductList from './components/ProductList';

const rootElement = document.getElementById('root');

if (rootElement) {
    const root = createRoot(rootElement);
    root.render(
        <React.StrictMode>
            <div style={{ fontFamily: 'sans-serif', padding: '20px' }}>
                <h2>Autonomous mode of the Products Microfrontend</h2>
                <ProductList />
            </div>
        </React.StrictMode>
    );
}