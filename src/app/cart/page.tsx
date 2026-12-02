import { CartContent } from "@/components/cart/CartContent";

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold text-slate-900">Keranjang Belanja</h1>
      <CartContent />
    </div>
  );
}
