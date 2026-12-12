import './index.css';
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
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white border border-slate-200 px-6 py-4 rounded-xl shadow-xs">
                <div className="text-sm text-slate-600">
                    Current session: <span className="font-semibold text-slate-900">{username}</span>
                </div>
                <button
                    onClick={logout}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                >
                    Logout
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Suspense fallback={<div className="p-8 bg-white border border-slate-200 rounded-xl text-center text-slate-400 animate-pulse">Loading catalog...</div>}>
                        <RemoteProductList />
                    </Suspense>
                </div>
                <div className="lg:col-span-1">
                    <Suspense fallback={<div className="p-8 bg-white border border-slate-200 rounded-xl text-center text-slate-400 animate-pulse">Loading cart...</div>}>
                        <RemoteCart />
                    </Suspense>
                </div>
            </div>
        </div>
    );
}

function App() {
    return (
        <AuthProvider>
            <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 font-sans">
                <div className="max-w-7xl mx-auto space-y-8">
                    <header className="border-b border-slate-200 pb-5">
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">🏛️ ValK Enterprise Console</h1>
                        <p className="mt-2 text-sm text-slate-500">Microfrontend platform (React 19 + Rsbuild) with JWT authentication and Spring Boot 4.2 API</p>
                    </header>
                    <MainContent />
                </div>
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