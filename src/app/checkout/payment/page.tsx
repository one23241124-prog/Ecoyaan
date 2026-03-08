"use client";
import React, { useState } from "react";
import { useCheckout } from "@/context/CheckoutContext";
import { useRouter } from "next/navigation";
import { StepIndicator } from "@/components/StepIndicator";
import { OrderSummaryPane } from "@/components/OrderSummaryPane";
import {
  MapPin, ShieldCheck, CreditCard, Smartphone, Building,
  Edit2, Lock
} from "lucide-react";

const PAYMENT_METHODS = [
  { id: "upi", label: "UPI", sub: "Google Pay, PhonePe, Paytm", icon: Smartphone },
  { id: "card", label: "Credit / Debit Card", sub: "Visa, Mastercard, RuPay", icon: CreditCard },
  { id: "netbanking", label: "Net Banking", sub: "All major Indian banks", icon: Building },
];

export default function PaymentPage() {
  const { cart, address } = useCheckout();
  const router = useRouter();
  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [isProcessing, setIsProcessing] = useState(false);

  React.useEffect(() => {
    if (!cart || cart.cartItems.length === 0) router.push("/cart");
    else if (!address) router.push("/checkout/address");
  }, [cart, address, router]);

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => router.push("/checkout/success"), 2000);
  };

  if (!cart || !address) return null;

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 leaf-bg">
      <StepIndicator currentStep={3} />

      <div className="animate-fade-in grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left: Payment form */}
        <div className="lg:col-span-2 space-y-5">

          {/* Address recap */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0 mt-0.5">
                <MapPin size={16} />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Delivering to</p>
                <p className="text-sm font-bold text-gray-900">{address.fullName}</p>
                <p className="text-sm text-gray-600 mt-0.5">
                  {address.city}, {address.state} – {address.pinCode}
                </p>
                <p className="text-xs text-gray-400 mt-1">{address.phone} · {address.email}</p>
              </div>
            </div>
            <button
              onClick={() => router.push("/checkout/address")}
              className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3 py-1.5 rounded-lg transition-colors flex-shrink-0"
            >
              <Edit2 size={11} /> Edit
            </button>
          </div>

          {/* Payment methods */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
              <CreditCard size={16} className="text-gray-500" />
              <h3 className="text-sm font-bold text-gray-800">Select Payment Method</h3>
            </div>
            <div className="p-4 space-y-3">
              {PAYMENT_METHODS.map(({ id, label, sub, icon: Icon }) => (
                <label
                  key={id}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                    selectedMethod === id
                      ? "border-emerald-500 bg-emerald-50/40"
                      : "border-gray-100 hover:border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={id}
                    checked={selectedMethod === id}
                    onChange={() => setSelectedMethod(id)}
                    className="sr-only"
                  />
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      selectedMethod === id
                        ? "bg-emerald-500 text-white"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">{label}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                      selectedMethod === id ? "border-emerald-500" : "border-gray-300"
                    }`}
                  >
                    {selectedMethod === id && (
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    )}
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Pay button */}
          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full py-4 rounded-xl font-bold text-base transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2.5
              bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700
              text-white shadow-lg shadow-emerald-200 hover:shadow-emerald-300
              disabled:opacity-70 disabled:cursor-not-allowed disabled:scale-100"
          >
            {isProcessing ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Processing Payment…
              </>
            ) : (
              <>
                <Lock size={18} />
                Pay Securely
              </>
            )}
          </button>

          <p className="text-xs text-center text-gray-400 flex items-center justify-center gap-1.5">
            <ShieldCheck size={12} />
            256-bit SSL encrypted · Your data is always safe
          </p>
        </div>

        {/* Right: Summary (read-only) */}
        <div className="lg:col-span-1">
          <div className="opacity-60 pointer-events-none">
            <OrderSummaryPane buttonLabel="" nextRoute="#" disabled />
          </div>
        </div>
      </div>
    </main>
  );
}
