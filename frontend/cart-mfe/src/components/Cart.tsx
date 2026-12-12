import React, { useState, useEffect } from 'react';

interface CartItem {
    id: number;
    title: string;
    price: number;
    quantity: number;
}

export default function Cart() {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    useEffect(() => {
        const handleAddToCart = (event: Event) => {
            const customEvent = event as CustomEvent<{ id: number; title: string; price: number }>;
            const product = customEvent.detail;

            setCartItems((prevCartItems) => {
                const existingItem = prevCartItems.find((item) => item.id === product.id);
                if (existingItem) {
                    return prevCartItems.map((item) =>
                        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                    );
                }

                return [...prevCartItems, { ...product, quantity: 1 }];
            });
        };

        window.addEventListener('add-to-cart', handleAddToCart);

        return () => window.removeEventListener('add-to-cart', handleAddToCart);
    }, []);

    const totalSum = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div style={{ padding: '15px', border: '1px solid #ffc107', borderRadius: '8px', background: '#fffdf5' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#856404' }}>Microfrontend: Cart ({totalCount})</h3>

            {cartItems.length === 0 ? (
                <p style={{ color: '#666', fontStyle: 'italic', margin: 0 }}>Cart is empty. Add something!</p>
            ) : (
                <>
                    <ul style={{ padding: 0, margin: '0 0 15px 0', listStyleType: 'none' }}>
                        {cartItems.map((item) => (
                            <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px dashed #ddd', fontSize: '14px' }}>
                                <span>{item.title} x{item.quantity}</span>
                                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                            </li>
                        ))}
                    </ul>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', borderTop: '2px solid #ffc107', paddingTop: '10px' }}>
                        <span>Total:</span>
                        <span style={{ color: '#28a745' }}>${totalSum.toFixed(2)}</span>
                    </div>
                </>
            )}
        </div>
    );
}