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

        fetch(`http://localhost:8080/api/${apiVersion}/products`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`Server error: ${res.status}`);
                }
                return res.json();
            })
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message || "Unable to fetch data");
                setLoading(false);
            });
    }, [apiVersion]);

    return (
        <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '8px', background: '#f9f9f9' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h3 style={{ margin: 0 }}>Microfrontend: Product List</h3>
                {/* Version switcher for API evolution demonstration */}
                <div>
                    <span style={{ marginRight: '10px', fontSize: '14px', fontWeight: 'bold' }}>API Version:</span>
                    <button
                        onClick={() => setApiVersion('v1')}
                        style={{
                            padding: '5px 10px',
                            backgroundColor: apiVersion === 'v1' ? '#007bff' : '#ccc',
                            color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '5px'
                        }}
                    >V1 (Only names)</button>
                    <button
                        onClick={() => setApiVersion('v2')}
                        style={{
                            padding: '5px 10px',
                            backgroundColor: apiVersion === 'v2' ? '#007bff' : '#ccc',
                            color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'
                        }}
                    >V2 (Names and prices)</button>
                </div>
            </div>

            {loading && <p style={{ color: '#666' }}>Loading products from backend...</p>}
            {error && <p style={{ color: 'red' }}>⚠️ {error}</p>}

            {!loading && !error && (
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                    {products.map(product => (
                        <li
                            key={product.id}
                            style={{
                                padding: '10px',
                                marginBottom: '8px',
                                background: 'white',
                                borderRadius: '4px',
                                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                                display: 'flex',
                                justifyContent: 'space-between'
                            }}
                        >
                            {/* Render data adaptively based on the structure of the response from the specific API version */}
                            {apiVersion === 'v1' ? (
                                <span style={{ fontWeight: 'bold' }}>{product.name}</span>
                            ) : (
                                <>
                                    <span style={{ fontWeight: 'bold' }}>{product.name}</span>
                                    <span style={{ color: '#28a745', fontWeight: 'bold' }}>{product.price} $</span>
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}