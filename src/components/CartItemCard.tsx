"use client";
import React, { useState } from "react";
import { CartItem } from "@/types";
import { useCheckout } from "@/context/CheckoutContext";
import { Plus, Minus, Trash2, Leaf } from "lucide-react";
import Image from "next/image";

// Eco-product color palette for fallback when image fails
const FALLBACK_COLORS = [
  { bg: "#e8f5e9", fg: "#2e7d32" },
  { bg: "#f1f8e9", fg: "#558b2f" },
  { bg: "#e0f2f1", fg: "#00695c" },
  { bg: "#f9fbe7", fg: "#827717" },
];

export function CartItemCard({ item }: { item: CartItem }) {
  const { updateQuantity } = useCheckout();
  const [imgError, setImgError] = useState(false);
  const fallback = FALLBACK_COLORS[item.product_id % FALLBACK_COLORS.length];

  return (
    <div className="group flex bg-white rounded-2xl p-4 sm:p-5 gap-4 items-center border border-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:border-emerald-100 transition-all duration-300">
      
      {/* Product image */}
      <div
        className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100"
        style={{ background: fallback.bg }}
      >
        {imgError || !item.image ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-1" style={{ color: fallback.fg }}>
            <Leaf size={24} />
            <span className="text-[9px] font-bold text-center px-2 leading-tight opacity-70">
              {item.product_name.split(" ").slice(0, 2).join(" ")}
            </span>
          </div>
        ) : (
          <Image
            src={item.image}
            alt={item.product_name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImgError(true)}
          />
        )}
        {/* Eco badge overlay */}
        <div className="absolute top-1.5 left-1.5 bg-white rounded-full p-0.5 shadow-sm border border-emerald-100">
          <Leaf size={9} className="text-emerald-500" />
        </div>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 flex flex-col justify-between gap-2 py-0.5">
        <div>
          <h3 className="text-sm sm:text-[15px] font-semibold text-gray-900 leading-snug line-clamp-2 pr-2">
            {item.product_name}
          </h3>
          <p className="text-xs text-emerald-600 font-semibold mt-0.5">
            ₹{item.product_price.toLocaleString("en-IN")}
            <span className="text-gray-400 font-normal"> / unit</span>
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center rounded-lg border border-gray-200 bg-gray-50 overflow-hidden">
            <button
              onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="p-1.5 px-2 text-gray-500 hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Decrease"
            >
              <Minus size={12} />
            </button>
            <span className="text-sm font-bold text-gray-900 w-7 text-center tabular-nums select-none">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
              className="p-1.5 px-2 text-gray-500 hover:bg-gray-200 transition-colors"
              aria-label="Increase"
            >
              <Plus size={12} />
            </button>
          </div>
          <button
            onClick={() => updateQuantity(item.product_id, 0)}
            className="text-[11px] text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1 px-2 py-1.5 rounded-lg hover:bg-red-50"
          >
            <Trash2 size={12} />
            <span className="hidden sm:inline">Remove</span>
          </button>
        </div>
      </div>

      {/* Line total */}
      <div className="text-right flex-shrink-0 ml-1">
        <div className="text-base sm:text-lg font-bold text-gray-900 tabular-nums">
          ₹{(item.product_price * item.quantity).toLocaleString("en-IN")}
        </div>
        {item.quantity > 1 && (
          <div className="text-[11px] text-gray-400 mt-0.5">
            {item.quantity} × ₹{item.product_price}
          </div>
        )}
      </div>
    </div>
  );
}
