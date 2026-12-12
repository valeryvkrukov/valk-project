import React, { useState, useEffect } from 'react';

interface ProductV1 {
    id: number;
    name: string;
}

interface ProductV2 {
    id: number;
    title: string;
    price: number;
}

export default function ProductList() {
    const [apiVersion, setApiVersion] = useState<'v1' | 'v2'>('v1');
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setLoading(true);
        setError(null);

        const token = (window as any).getAuthToken ? (window as any).getAuthToken() : null;
        const headers: Record<string, string> = {
            'Content-Type': 'application/json'
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        fetch(`http://localhost:8080/api/${apiVersion}/products`, {
            method: 'GET',
            headers: headers
        }).then((res) => {
            if (res.status === 403) {
                throw new Error('Access Denied (HTTP 403). Authorization required for v2!');
            }
            if (!res.ok) {
                throw new Error(`Server error: ${res.status}`);
            }
            return res.json();
        }).then((data) => {
            setProducts(data);
            setLoading(false);
        }).catch((err) => {
            setError(err.message || 'Unable to fetch data');
            setLoading(false);
        });
    }, [apiVersion]);

    return (
        <div className="bg-white border border-slate-200 rounded-xl shadow-xs p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <span>📦</span> Product Catalog
                </h3>

                <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
                    <button
                        onClick={() => setApiVersion('v1')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${apiVersion === 'v1' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
                    >
                        v1 (Public)
                    </button>
                    <button
                        onClick={() => setApiVersion('v2')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${apiVersion === 'v2' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
                    >
                        v2 (JWT Protection)
                    </button>
                </div>
            </div>

            {loading && <div className="text-center text-sm text-slate-400 py-6 animate-pulse">Loading data from API...</div>}
            {error && <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600 font-medium">⚠️ {error}</div>}

            {!loading && !error && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="p-4 bg-white border border-slate-100 rounded-xl hover:border-slate-300 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between gap-4"
                        >
                            {apiVersion === 'v1' ? (
                                <span className="font-semibold text-slate-800 text-sm">{product.name}</span>
                            ) : (
                                <>
                                    <div className="flex flex-col">
                                        <span className="font-bold text-slate-900 text-sm">{product.name}</span>
                                        <span className="text-xs text-slate-400 mt-0.5">ID: #00{product.id}</span>
                                    </div>
                                    <div className="flex items-center justify-between border-t border-slate-50 pt-3 mt-auto">
                                        <span className="text-base font-extrabold text-emerald-600">${product.price}</span>
                                        <button
                                            onClick={() => {
                                                window.dispatchEvent(new CustomEvent('add-to-cart', {
                                                    detail: { id: product.id, title: product.name, price: product.price }
                                                }));
                                            }}
                                            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                                        >
                                            Add
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}