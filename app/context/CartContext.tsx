"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface CartContextType {
  cartItems: any[];
  setCartItems: (items: any[]) => void;
  fetchCart: (userId: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<any[]>([]);

  const fetchCart = async (userId: string) => {
    const res = await fetch(`/api/cart?userId=${userId}`);
    const data = await res.json();
    setCartItems(data);
  };

  return (
    <CartContext.Provider value={{ cartItems, setCartItems, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
