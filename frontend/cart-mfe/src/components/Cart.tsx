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
        <div className="bg-white border border-slate-200 rounded-xl shadow-xs p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center justify-between">
                <span className="flex items-center gap-2"><span>🛒</span> Cart</span>
                {totalCount > 0 && <span className="bg-slate-900 text-white text-xs font-bold px-2 py-0.5 rounded-full">{totalCount}</span>}
            </h3>

            {cartItems.length === 0 ? (
                <div className="text-center py-8 border-2 border-dashed border-slate-100 rounded-xl">
                    <p className="text-sm text-slate-400 font-medium">Cart is empty</p>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto pr-1">
                        {cartItems.map((item) => (
                            <div key={item.id} className="py-2.5 flex justify-between items-center text-sm">
                                <div className="flex flex-col">
                                    <span className="font-semibold text-slate-800">{item.title}</span>
                                    <span className="text-xs text-slate-400">Count: {item.quantity}</span>
                                </div>
                                <strong className="text-slate-900 font-bold">${(item.price * item.quantity).toFixed(2)}</strong>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-slate-200 pt-4 flex justify-between items-center">
                        <span className="text-sm font-bold text-slate-600">Total Amount:</span>
                        <span className="text-xl font-black text-slate-900">${totalSum.toFixed(2)}</span>
                    </div>

                    <button className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer text-center">
                        Place Order
                    </button>
                </div>
            )}
        </div>
    );
}