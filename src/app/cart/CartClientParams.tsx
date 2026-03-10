"use client";
import React, { useEffect } from "react";
import { useCheckout } from "@/context/CheckoutContext";
import { CartData } from "@/types";
import { CartItemCard } from "@/components/CartItemCard";
import { OrderSummaryPane } from "@/components/OrderSummaryPane";
import { StickyStepActions } from "@/components/StickyStepActions";
import { ShoppingBag, Leaf, PackageX } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CartClientParams({ initialData }: { initialData: CartData }) {
  const { cart, setCart } = useCheckout();
  const router = useRouter();

  useEffect(() => {
    if (!cart) setCart(initialData);
  }, [initialData, cart, setCart]);

  const displayCart = cart || initialData;

  if (displayCart.cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-5">
          <PackageX size={36} className="text-gray-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 max-w-sm mb-8">
          Looks like you haven&apos;t added any sustainable products yet. Start shopping!
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl transition-all active:scale-[0.98]"
        >
          <ShoppingBag size={18} />
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="animate-fade-in grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left: Items */}
        <div className="lg:col-span-2 space-y-3">
          {/* Eco banner */}
          <div className="flex items-center gap-3 bg-linear-to-r from-emerald-500 to-green-500 text-white rounded-xl px-4 py-3 text-sm font-medium shadow-sm shadow-emerald-200">
            <Leaf size={16} className="shrink-0" />
            <span>🌍 Every purchase supports sustainable brands. Shop guilt-free!</span>
          </div>

          {/* Product cards */}
          {displayCart.cartItems.map((item, i) => (
            <div key={item.product_id} style={{ animationDelay: `${i * 80}ms` }} className="animate-fade-in">
              <CartItemCard item={item} />
            </div>
          ))}
        </div>

        {/* Right: Summary */}
        <div className="lg:col-span-1">
          <OrderSummaryPane buttonLabel="" nextRoute="#" disabled />
        </div>
      </div>

      <StickyStepActions
        backLabel="Back to Shopping"
        onBack={() => router.push("/")}
        nextLabel="Next Step"
        onNext={() => router.push("/checkout/address")}
      />
    </>
  );
}
