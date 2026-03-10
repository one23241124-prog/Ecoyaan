import { CartData } from "@/types";
import CartClientParams from "./CartClientParams";
import { ShoppingBag } from "lucide-react";

async function getCartData(): Promise<CartData> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const data = (await import("@/data/mock.json")).default as CartData;
  return data;
}

export default async function CartPage() {
  const cartData = await getCartData();

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 pb-28 leaf-bg">
      {/* Page title */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
          <ShoppingBag size={20} />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight leading-none">
            Shopping Cart
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Review your sustainable choices</p>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-emerald-200 via-green-100 to-transparent my-6" />

      <CartClientParams initialData={cartData} />
    </main>
  );
}
