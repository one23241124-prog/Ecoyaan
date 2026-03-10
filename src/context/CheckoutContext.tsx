"use client";

import React, { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { CartData, ShippingAddress } from "../types";

interface CheckoutContextProps {
  cart: CartData | null;
  setCart: React.Dispatch<React.SetStateAction<CartData | null>>;
  address: ShippingAddress | null;
  setAddress: (next: ShippingAddress | null) => void;
  addresses: ShippingAddress[];
  selectedAddressId: string | null;
  selectAddress: (id: string) => void;
  saveAddress: (next: ShippingAddress) => void;
  updateQuantity: (productId: number, newQuantity: number) => void;
}

type CheckoutSnapshot = {
  cart: CartData | null;
  addresses: ShippingAddress[];
  selectedAddressId: string | null;
};

const CheckoutContext = createContext<CheckoutContextProps | undefined>(undefined);

const CART_STORAGE_KEY = "ecoyaan.checkout.cart";
const ADDRESSES_STORAGE_KEY = "ecoyaan.checkout.addresses";
const SELECTED_ADDRESS_STORAGE_KEY = "ecoyaan.checkout.selectedAddressId";

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartData | null>(null);
  const [addresses, setAddresses] = useState<ShippingAddress[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const loadState = async () => {
      let fallbackCart: CartData | null = null;
      let fallbackAddresses: ShippingAddress[] = [];
      let fallbackSelectedAddressId: string | null = null;

      try {
        const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);
        const storedAddresses = window.localStorage.getItem(ADDRESSES_STORAGE_KEY);
        const storedSelectedAddress = window.localStorage.getItem(SELECTED_ADDRESS_STORAGE_KEY);

        if (storedCart) fallbackCart = JSON.parse(storedCart) as CartData;
        if (storedAddresses) fallbackAddresses = JSON.parse(storedAddresses) as ShippingAddress[];
        if (storedSelectedAddress) fallbackSelectedAddressId = storedSelectedAddress;
      } catch {
        // Continue with backend only.
      }

      try {
        const response = await fetch("/api/checkout-state", { cache: "no-store" });
        if (!response.ok) throw new Error("Backend state load failed");

        const serverState = (await response.json()) as CheckoutSnapshot;
        setCart(serverState.cart ?? fallbackCart);
        setAddresses(serverState.addresses ?? fallbackAddresses);
        setSelectedAddressId(serverState.selectedAddressId ?? fallbackSelectedAddressId);
      } catch {
        setCart(fallbackCart);
        setAddresses(fallbackAddresses);
        setSelectedAddressId(fallbackSelectedAddressId);
      } finally {
        setIsHydrated(true);
      }
    };

    void loadState();
  }, []);

  useEffect(() => {
    if (!isHydrated || typeof window === "undefined") return;

    const snapshot: CheckoutSnapshot = { cart, addresses, selectedAddressId };

    if (cart) {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } else {
      window.localStorage.removeItem(CART_STORAGE_KEY);
    }
    window.localStorage.setItem(ADDRESSES_STORAGE_KEY, JSON.stringify(addresses));
    if (selectedAddressId) {
      window.localStorage.setItem(SELECTED_ADDRESS_STORAGE_KEY, selectedAddressId);
    } else {
      window.localStorage.removeItem(SELECTED_ADDRESS_STORAGE_KEY);
    }

    const persistTimer = window.setTimeout(() => {
      void fetch("/api/checkout-state", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(snapshot),
      });
    }, 120);

    return () => window.clearTimeout(persistTimer);
  }, [cart, addresses, selectedAddressId, isHydrated]);

  useEffect(() => {
    if (!selectedAddressId) return;
    const isSelectedStillValid = addresses.some((entry) => entry.id === selectedAddressId);
    if (!isSelectedStillValid) setSelectedAddressId(addresses[0]?.id ?? null);
  }, [addresses, selectedAddressId]);

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (!cart) return;
    const newItems = cart.cartItems
      .map((item) =>
        item.product_id === productId ? { ...item, quantity: Math.max(0, newQuantity) } : item
      )
      .filter((item) => item.quantity > 0);
    setCart({ ...cart, cartItems: newItems });
  };

  const saveAddress = (next: ShippingAddress) => {
    setAddresses((prev) => {
      const exists = prev.some((entry) => entry.id === next.id);
      if (exists) return prev.map((entry) => (entry.id === next.id ? next : entry));
      return [...prev, next];
    });
    setSelectedAddressId(next.id);
  };

  const setAddress = (next: ShippingAddress | null) => {
    if (!next) {
      setSelectedAddressId(null);
      return;
    }
    saveAddress(next);
  };

  const selectAddress = (id: string) => {
    setSelectedAddressId(id);
  };

  const address = useMemo(
    () => addresses.find((entry) => entry.id === selectedAddressId) ?? null,
    [addresses, selectedAddressId]
  );

  return (
    <CheckoutContext.Provider
      value={{
        cart,
        setCart,
        address,
        setAddress,
        addresses,
        selectedAddressId,
        selectAddress,
        saveAddress,
        updateQuantity,
      }}
    >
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
