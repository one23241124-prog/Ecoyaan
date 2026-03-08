"use client";
import React, { useEffect, useState } from "react";
import { useCheckout } from "@/context/CheckoutContext";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Leaf, Package, Truck } from "lucide-react";

export default function SuccessPage() {
  const { setCart, setAddress } = useCheckout();
  const [orderId] = useState(() => `ECO-${Math.floor(Math.random() * 900000) + 100000}`);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 100);
    const t2 = setTimeout(() => { setCart(null); setAddress(null); }, 800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [setCart, setAddress]);

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-16 leaf-bg">
      <div
        className={`w-full max-w-md transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        {/* Confetti-like scattered leaves (decorative) */}
        <div className="flex justify-center gap-3 mb-4 text-emerald-300 select-none" aria-hidden>
          {["🌿","🌱","🍃","🌿","🌱"].map((e, i) => (
            <span key={i} className="text-xl" style={{ animationDelay: `${i * 120}ms` }}>{e}</span>
          ))}
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-emerald-100 overflow-hidden">
          {/* Green top bar */}
          <div className="h-2 w-full bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500" />

          <div className="px-8 py-8 text-center">
            {/* Success icon */}
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-5 pulse-ring">
              <CheckCircle2 size={44} className="text-emerald-500" />
            </div>

            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
              Order Placed! 🎉
            </h1>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Thank you for choosing sustainable products. Your eco-friendly order is on its way!
            </p>

            {/* Order ID badge */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 mb-6 flex items-center justify-between">
              <div className="text-left">
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Order ID</p>
                <p className="text-gray-900 font-mono font-bold tracking-wide mt-0.5">{orderId}</p>
              </div>
              <Leaf size={20} className="text-emerald-400" />
            </div>

            {/* Timeline steps */}
            <div className="flex justify-between text-xs text-center gap-2 mb-8">
              {[
                { icon: CheckCircle2, label: "Order Placed", done: true },
                { icon: Package, label: "Processing", done: false },
                { icon: Truck, label: "Shipped", done: false },
              ].map(({ icon: Icon, label, done }, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${done ? "bg-emerald-500 border-emerald-500 text-white" : "bg-white border-gray-200 text-gray-400"}`}>
                    <Icon size={14} />
                  </div>
                  <span className={done ? "font-semibold text-emerald-600" : "text-gray-400"}>{label}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link
              href="/cart"
              className="w-full inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3.5 px-6 rounded-xl transition-all active:scale-[0.98] shadow-sm"
            >
              Continue Shopping
              <ArrowRight size={17} />
            </Link>
            <p className="text-xs text-gray-400 mt-4">
              A confirmation email will be sent to your inbox.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
