"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface CartContextType {
  cartItems: any[];
  setCartItems: (items: any[]) => void;
  fetchCart: (userId: string) => void;
  addToCartLocal: (item: any) => void;
  removeFromCartLocal: (id: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<any[]>([]);

  const fetchCart = async (userId: string) => {
    const res = await fetch(`/api/cart?userId=${userId}`);
    const data = await res.json();
    setCartItems(data);
  };

  const addToCartLocal = (item: any) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      } else {
        return [...prev, item];
      }
    });
  };

  const removeFromCartLocal = (id: number) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <CartContext.Provider
      value={{ cartItems, setCartItems, fetchCart, addToCartLocal, removeFromCartLocal }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
