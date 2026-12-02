"use client";

import Link from "next/link";
import { formatRupiah } from "@/lib/format";
import { useCart } from "@/components/cart/CartProvider";
import { CartItem } from "@/components/cart/CartItem";

export function CartContent() {
  const { items, totalItems, totalPrice, hydrated, clearCart } = useCart();

  if (!hydrated) {
    return <p className="text-slate-500">Memuat keranjang...</p>;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center">
        <p className="text-lg font-semibold text-slate-700">Keranjang kamu kosong</p>
        <p className="mt-1 text-sm text-slate-500">Yuk, mulai belanja produk favoritmu.</p>
        <Link href="/products" className="mt-6 inline-block rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700">
          Belanja Sekarang
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        {items.map((item) => (
          <CartItem key={item.productId} item={item} />
        ))}
        <div className="flex justify-between">
          <button onClick={clearCart} className="text-sm font-medium text-red-600 hover:underline">
            Kosongkan keranjang
          </button>
          <Link href="/products" className="text-sm font-medium text-indigo-600 hover:underline">
            Lanjut belanja
          </Link>
        </div>
      </div>

      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-900">Ringkasan Pesanan</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-slate-500">Total item</dt>
            <dd className="font-medium">{totalItems}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Subtotal</dt>
            <dd className="font-medium">{formatRupiah(totalPrice)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Ongkir</dt>
            <dd className="font-medium text-emerald-600">Gratis</dd>
          </div>
        </dl>
        <div className="mt-4 border-t border-slate-100 pt-4 flex justify-between text-base font-bold">
          <span>Total</span>
          <span className="text-indigo-600">{formatRupiah(totalPrice)}</span>
        </div>
        <Link
          href="/checkout"
          className="mt-6 block w-full rounded-lg bg-indigo-600 px-4 py-3 text-center font-semibold text-white hover:bg-indigo-700"
        >
          Checkout
        </Link>
      </aside>
    </div>
  );
}
