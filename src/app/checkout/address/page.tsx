"use client";
import React, { useState } from "react";
import { useCheckout } from "@/context/CheckoutContext";
import { useRouter } from "next/navigation";
import { StepIndicator } from "@/components/StepIndicator";
import { ShippingAddress } from "@/types";
import { StickyStepActions } from "@/components/StickyStepActions";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Building2,
  Globe,
  Plus,
  Pencil,
  CheckCircle2,
} from "lucide-react";

const INDIAN_STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana",
  "Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur",
  "Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana",
  "Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Puducherry","Chandigarh","Ladakh","J&K",
];

function Field({
  label, name, value, onChange, error, icon: Icon, placeholder, type = "text", maxLength, list,
}: {
  label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string; icon: React.ElementType; placeholder: string; type?: string; maxLength?: number; list?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1.5">
        {label}
      </label>
      <div className="relative">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
          <Icon size={15} />
        </div>
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          maxLength={maxLength}
          list={list}
          placeholder={placeholder}
          className={`w-full pl-9 pr-4 py-3 text-sm rounded-xl border transition-all duration-200 outline-none focus:ring-2 bg-gray-50 focus:bg-white
            ${error
              ? "border-red-400 focus:border-red-400 focus:ring-red-100"
              : "border-gray-200 focus:border-emerald-500 focus:ring-emerald-100"
            }`}
        />
      </div>
      {error && <p className="text-red-500 text-xs mt-1.5 font-medium">{error}</p>}
    </div>
  );
}

export default function AddressPage() {
  const { cart, address, addresses, selectedAddressId, selectAddress, saveAddress } = useCheckout();
  const router = useRouter();
  const [formData, setFormData] = useState<Omit<ShippingAddress, "id">>(
    address
      ? {
          fullName: address.fullName,
          email: address.email,
          phone: address.phone,
          pinCode: address.pinCode,
          city: address.city,
          state: address.state,
        }
      : { fullName: "", email: "", phone: "", pinCode: "", city: "", state: "" }
  );
  const [editingAddressId, setEditingAddressId] = useState<string | null>(address?.id ?? null);
  const [errors, setErrors] = useState<Partial<ShippingAddress>>({});

  React.useEffect(() => {
    if (!cart || cart.cartItems.length === 0) router.push("/cart");
  }, [cart, router]);

  React.useEffect(() => {
    if (!address) return;
    setFormData({
      fullName: address.fullName,
      email: address.email,
      phone: address.phone,
      pinCode: address.pinCode,
      city: address.city,
      state: address.state,
    });
    setEditingAddressId(address.id);
  }, [address?.id]);

  const validate = () => {
    const e: Partial<ShippingAddress> = {};
    if (!formData.fullName.trim()) e.fullName = "Full name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = "Please enter a valid email";
    if (!/^\d{10}$/.test(formData.phone)) e.phone = "Phone must be exactly 10 digits";
    if (!/^\d{6}$/.test(formData.pinCode)) e.pinCode = "PIN must be 6 digits";
    if (!formData.city.trim()) e.city = "City is required";
    if (!formData.state.trim()) e.state = "State is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const nextAddress: ShippingAddress = {
      id: editingAddressId ?? `addr-${Date.now()}`,
      ...formData,
    };
    saveAddress(nextAddress);
    setEditingAddressId(nextAddress.id);
  };

  const handleNext = () => {
    if (editingAddressId) {
      if (!validate()) return;
      saveAddress({ id: editingAddressId, ...formData });
      router.push("/checkout/payment");
      return;
    }

    if (!selectedAddressId) {
      if (!validate()) return;
      const nextAddress: ShippingAddress = {
        id: `addr-${Date.now()}`,
        ...formData,
      };
      saveAddress(nextAddress);
    }

    router.push("/checkout/payment");
  };

  const handleAddNew = () => {
    setEditingAddressId(null);
    setErrors({});
    setFormData({ fullName: "", email: "", phone: "", pinCode: "", city: "", state: "" });
  };

  const handleEditAddress = (entry: ShippingAddress) => {
    selectAddress(entry.id);
    setEditingAddressId(entry.id);
    setErrors({});
    setFormData({
      fullName: entry.fullName,
      email: entry.email,
      phone: entry.phone,
      pinCode: entry.pinCode,
      city: entry.city,
      state: entry.state,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof ShippingAddress])
      setErrors({ ...errors, [e.target.name]: undefined });
  };

  if (!cart || cart.cartItems.length === 0) return null;

  return (
    <main className="max-w-5xl mx-auto px-4 py-10 pb-28 leaf-bg">
      <StepIndicator currentStep={2} />

      <div className="animate-fade-in bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Card header */}
        <div className="px-8 py-6 border-b border-gray-100 bg-linear-to-r from-gray-50 to-white flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
            <MapPin size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Delivery Address</h2>
            <p className="text-sm text-gray-500">Tell us where to send your eco products</p>
          </div>
        </div>

        <div className="px-8 pt-7 pb-3 space-y-4 border-b border-gray-100 bg-linear-to-r from-emerald-50/60 to-white">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-gray-800">Saved Addresses</h3>
            <button
              type="button"
              onClick={handleAddNew}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-100 px-3 py-1.5 rounded-full hover:bg-emerald-200 transition-colors"
            >
              <Plus size={13} />
              Add New
            </button>
          </div>

          {addresses.length === 0 && (
            <p className="text-sm text-gray-500">No saved addresses yet. Add your first address below.</p>
          )}

          <div className="space-y-2.5">
            {addresses.map((entry) => (
              <div
                key={entry.id}
                className={`rounded-xl border p-3 flex items-start justify-between gap-3 transition-colors ${
                  selectedAddressId === entry.id ? "border-emerald-400 bg-emerald-50" : "border-gray-200 bg-white"
                }`}
              >
                <label className="flex items-start gap-2.5 flex-1 cursor-pointer">
                  <input
                    type="radio"
                    name="selectedAddress"
                    checked={selectedAddressId === entry.id}
                    onChange={() => selectAddress(entry.id)}
                    className="mt-0.5"
                  />
                  <div>
                    <p className="text-sm font-semibold text-gray-900 flex items-center gap-1.5">
                      {entry.fullName}
                      {selectedAddressId === entry.id && <CheckCircle2 size={14} className="text-emerald-600" />}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{entry.phone} · {entry.email}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {entry.city}, {entry.state} - {entry.pinCode}
                    </p>
                  </div>
                </label>
                <button
                  type="button"
                  onClick={() => handleEditAddress(entry)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600 hover:text-gray-900"
                >
                  <Pencil size={12} />
                  Edit
                </button>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSaveAddress} className="px-8 py-7 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-gray-800">
              {editingAddressId ? "Edit Address" : "New Address"}
            </h3>
            <button
              type="submit"
              className="text-xs font-semibold text-emerald-700 bg-emerald-100 hover:bg-emerald-200 px-3 py-1.5 rounded-full transition-colors"
            >
              Save Address
            </button>
          </div>

          {/* Row 1 */}
          <Field label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange}
            error={errors.fullName} icon={User} placeholder="Jane Doe" />

          {/* Row 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Email Address" name="email" value={formData.email} onChange={handleChange}
              error={errors.email} icon={Mail} placeholder="jane@example.com" type="email" />
            <Field label="Phone Number" name="phone" value={formData.phone} onChange={handleChange}
              error={errors.phone} icon={Phone} placeholder="9876543210" maxLength={10} />
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <Field label="PIN Code" name="pinCode" value={formData.pinCode} onChange={handleChange}
              error={errors.pinCode} icon={MapPin} placeholder="500001" maxLength={6} />
            <Field label="City" name="city" value={formData.city} onChange={handleChange}
              error={errors.city} icon={Building2} placeholder="Hyderabad" />
            <Field label="State" name="state" value={formData.state} onChange={handleChange}
              error={errors.state} icon={Globe} placeholder="Telangana" list="states-list" />
            <datalist id="states-list">
              {INDIAN_STATES.map((s) => <option key={s} value={s} />)}
            </datalist>
          </div>
        </form>
      </div>

      <StickyStepActions
        backLabel="Back to Cart"
        onBack={() => router.push("/cart")}
        nextLabel="Next Step"
        onNext={handleNext}
      />
    </main>
  );
}
