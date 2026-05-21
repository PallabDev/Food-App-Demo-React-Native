import React, { createContext, useContext, useMemo, useState } from 'react';

type CartItem = {
    restaurantId: string;
    restaurantName: string;
    price: number;
    quantity: number;
};

type CartContextValue = {
    items: CartItem[];
    itemCount: number;
    total: number;
    addToCart: (item: Omit<CartItem, 'quantity'>) => void;
    clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);

    const value = useMemo<CartContextValue>(() => {
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
        const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

        return {
            items,
            itemCount,
            total,
            addToCart(item) {
                setItems((currentItems) => {
                    const existing = currentItems.find((cartItem) => cartItem.restaurantId === item.restaurantId);
                    if (existing) {
                        return currentItems.map((cartItem) =>
                            cartItem.restaurantId === item.restaurantId
                                ? { ...cartItem, quantity: cartItem.quantity + 1 }
                                : cartItem,
                        );
                    }
                    return [...currentItems, { ...item, quantity: 1 }];
                });
            },
            clearCart() {
                setItems([]);
            },
        };
    }, [items]);

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used inside CartProvider');
    }
    return context;
}
