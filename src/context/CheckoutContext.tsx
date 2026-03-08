"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { CartData, ShippingAddress } from "../types";

interface CheckoutContextProps {
  cart: CartData | null;
  setCart: React.Dispatch<React.SetStateAction<CartData | null>>;
  address: ShippingAddress | null;
  setAddress: React.Dispatch<React.SetStateAction<ShippingAddress | null>>;
  updateQuantity: (productId: number, newQuantity: number) => void;
}

const CheckoutContext = createContext<CheckoutContextProps | undefined>(undefined);

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartData | null>(null);
  const [address, setAddress] = useState<ShippingAddress | null>(null);

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (!cart) return;
    const newItems = cart.cartItems.map((item) =>
      item.product_id === productId ? { ...item, quantity: Math.max(1, newQuantity) } : item
    );
    setCart({ ...cart, cartItems: newItems });
  };

  return (
    <CheckoutContext.Provider value={{ cart, setCart, address, setAddress, updateQuantity }}>
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const context = useContext(CheckoutContext);
  if (context === undefined) {
    throw new Error("useCheckout must be used within a CheckoutProvider");
  }
  return context;
}
