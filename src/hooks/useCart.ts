import { useState, useCallback } from 'react';
import type { Product } from '../data/products';

export interface CartItem {
    product: Product;
    quantity: number;
    isSubscription: boolean;
}

export interface Cart {
    items: CartItem[];
    totalItems: number;
    totalPrice: number;
    addToCart: (product: Product, quantity?: number, isSubscription?: boolean) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    toggleSubscription: (productId: string) => void;
    clearCart: () => void;
}

export function useCart(): Cart {
    const [items, setItems] = useState<CartItem[]>([]);

    const addToCart = useCallback((product: Product, quantity = 1, isSubscription = false) => {
        setItems(prev => {
            const existing = prev.find(item => item.product.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            return [...prev, { product, quantity, isSubscription }];
        });
    }, []);

    const removeFromCart = useCallback((productId: string) => {
        setItems(prev => prev.filter(item => item.product.id !== productId));
    }, []);

    const updateQuantity = useCallback((productId: string, quantity: number) => {
        if (quantity <= 0) {
            setItems(prev => prev.filter(item => item.product.id !== productId));
        } else {
            setItems(prev =>
                prev.map(item =>
                    item.product.id === productId ? { ...item, quantity } : item
                )
            );
        }
    }, []);

    const toggleSubscription = useCallback((productId: string) => {
        setItems(prev =>
            prev.map(item =>
                item.product.id === productId
                    ? { ...item, isSubscription: !item.isSubscription }
                    : item
            )
        );
    }, []);

    const clearCart = useCallback(() => {
        setItems([]);
    }, []);

    const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
    const totalPrice = items.reduce((acc, item) => {
        const price = item.isSubscription ? item.product.price * 0.85 : item.product.price;
        return acc + price * item.quantity;
    }, 0);

    return {
        items,
        totalItems,
        totalPrice,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleSubscription,
        clearCart,
    };
}
