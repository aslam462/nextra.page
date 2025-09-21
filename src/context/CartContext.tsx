'use client';

import React, { createContext, useContext, useState } from 'react';

// 1️⃣ Define the shape of our cart context
type CartContextType = {
  cart: any[];
  addToCart: (product: any) => void;
  removeFromCart: (id: number) => void;
};

// 2️⃣ Create the Context with a default value
const CartContext = createContext<CartContextType | undefined>(undefined);

// 3️⃣ Create the Provider component
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (product: any) => {
    // Prevent duplicates
    setCart((prev) =>
      prev.find((p) => p.id === product.id) ? prev : [...prev, product]
    );
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

// 4️⃣ Custom hook for easy use
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
