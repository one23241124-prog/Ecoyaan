"use client";
import React from "react";
import { useCheckout } from "@/context/CheckoutContext";
import { useRouter } from "next/navigation";
import { Lock, Truck, Sparkles } from "lucide-react";

export function OrderSummaryPane({
  buttonLabel,
  nextRoute,
  disabled = false,
}: {
  buttonLabel: string;
  nextRoute: string;
  disabled?: boolean;
}) {
  const { cart } = useCheckout();
  const router = useRouter();

  if (!cart) return null;

  const subtotal = cart.cartItems.reduce(
    (acc, item) => acc + item.product_price * item.quantity,
    0
  );
  const total = subtotal + cart.shipping_fee - cart.discount_applied;
  const itemCount = cart.cartItems.reduce((a, i) => a + i.quantity, 0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-24 flex flex-col">
      {/* Green top accent strip */}
      <div className="h-1.5 w-full bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500" />

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>
          <span className="text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full">
            {itemCount} item{itemCount !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Line items */}
        <div className="space-y-3.5 text-sm text-gray-600 mb-5">
          {cart.cartItems.map((item) => (
            <div key={item.product_id} className="flex justify-between gap-2">
              <span className="flex-1 text-gray-700 line-clamp-1">
                {item.product_name}
                <span className="text-gray-400 ml-1">×{item.quantity}</span>
              </span>
              <span className="font-medium text-gray-900 tabular-nums">
                ₹{(item.product_price * item.quantity).toLocaleString("en-IN")}
              </span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-gray-200 mb-4" />

        <div className="space-y-2.5 text-sm text-gray-600 mb-5">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-medium text-gray-800">₹{subtotal.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-1.5">
              <Truck size={13} className="text-gray-400" />
              Standard Shipping
            </span>
            <span className="font-medium text-gray-800">₹{cart.shipping_fee}</span>
          </div>
          {cart.discount_applied > 0 && (
            <div className="flex justify-between text-emerald-600 font-medium">
              <span className="flex items-center gap-1.5">
                <Sparkles size={13} />
                Discount
              </span>
              <span>−₹{cart.discount_applied}</span>
            </div>
          )}
        </div>

        {/* Grand total */}
        <div className="bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-100 rounded-xl px-4 py-3.5 flex justify-between items-center mb-6">
          <span className="text-gray-800 font-semibold">Grand Total</span>
          <span className="text-2xl font-extrabold text-emerald-700 tabular-nums">
            ₹{total.toLocaleString("en-IN")}
          </span>
        </div>

        {/* CTA */}
        {!disabled && (
          <button
            onClick={() => router.push(nextRoute)}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-emerald-200 hover:shadow-lg active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <Lock size={15} />
            {buttonLabel}
          </button>
        )}

        <div className="flex items-center justify-center gap-4 mt-4">
          {["UPI", "VISA", "MC", "RuPay"].map((brand) => (
            <span
              key={brand}
              className="text-[10px] font-bold text-gray-400 border border-gray-200 rounded px-1.5 py-0.5 tracking-wide"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
