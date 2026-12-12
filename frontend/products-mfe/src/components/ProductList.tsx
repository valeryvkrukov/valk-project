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
        <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '8px', background: '#f9f9f9' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h3 style={{ margin: 0 }}>Microfrontend: Product List</h3>

                <div>
                    <span style={{ marginRight: '10px', fontSize: '14px', fontWeight: 'bold' }}>API version:</span>
                    <button
                        onClick={() => setApiVersion('v1')}
                        style={{
                            padding: '5px 10px',
                            backgroundColor: apiVersion === 'v1' ? '#007bff' : '#ccc',
                            color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '5px'
                        }}
                    >
                        v1 (Public)
                    </button>
                    <button
                        onClick={() => setApiVersion('v2')}
                        style={{
                            padding: '5px 10px',
                            backgroundColor: apiVersion === 'v2' ? '#007bff' : '#ccc',
                            color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'
                        }}
                    >
                        v2 (Private with JWT)
                    </button>
                </div>
            </div>

            {loading && <p style={{ color: '#666' }}>Loading products from backend...</p>}
            {error && <p style={{ color: 'red' }}>⚠️ {error}</p>}

            {!loading && !error && (
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                    {products.map((product) => (
                        <li
                            key={product.id}
                            style={{ padding: '10px', marginBottom: '8px', background: 'white', borderRadius: '4px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                        >
                            {apiVersion === 'v1' ? (
                                <span style={{ fontWeight: 'bold' }}>{product.name}</span>
                            ) : (
                                <>
                                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                                        <span style={{ fontWeight: 'bold' }}>{product.name}</span>
                                        <span style={{ color: '#28a745', fontSize: '14px' }}>${product.price}</span>
                                    </div>
                                    <button
                                        onClick={() => {
                                            const event = new CustomEvent('add-to-cart', {
                                                detail: { id: product.id, title: product.name, price: product.price }
                                            });
                                            window.dispatchEvent(event);
                                        }}
                                        style={{ padding: '6px 12px', background: '#ffc107', color: '#000', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                                    >＋</button>
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}