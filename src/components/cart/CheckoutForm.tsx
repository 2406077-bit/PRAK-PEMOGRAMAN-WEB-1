"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { formatRupiah } from "@/lib/format";
import { useCart } from "@/components/cart/CartProvider";
import { placeOrder, type OrderResult } from "@/app/checkout/actions";

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";

export function CheckoutForm({ userName }: { userName: string }) {
  const { items, totalPrice, clearCart, hydrated } = useCart();
  const router = useRouter();
  const [state, formAction, pending] = useActionState<OrderResult, FormData>(placeOrder, null);

  useEffect(() => {
    if (state?.ok) {
      clearCart();
      router.push(`/orders/${state.orderId}`);
    }
  }, [state, clearCart, router]);

  if (hydrated && items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center">
        <p className="text-lg font-semibold text-slate-700">Keranjang kosong</p>
        <p className="mt-1 text-sm text-slate-500">Tambahkan produk sebelum checkout.</p>
        <Link href="/products" className="mt-6 inline-block rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700">
          Belanja Sekarang
        </Link>
      </div>
    );
  }

  const cartPayload = JSON.stringify(items.map((i) => ({ productId: i.productId, quantity: i.quantity })));

  return (
    <form action={formAction} className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Informasi Pengiriman</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm">
              <span className="mb-1 block font-medium text-slate-600">Nama Penerima *</span>
              <input name="shippingName" required defaultValue={userName} className={inputClass} />
            </label>
            <label className="text-sm">
              <span className="mb-1 block font-medium text-slate-600">Nomor Telepon *</span>
              <input name="shippingPhone" required placeholder="08xxxxxxxxxx" className={inputClass} />
            </label>
            <label className="text-sm sm:col-span-2">
              <span className="mb-1 block font-medium text-slate-600">Alamat Lengkap *</span>
              <textarea name="shippingAddress" required rows={3} className={inputClass} placeholder="Jalan, nomor, kelurahan, kecamatan, kota, kode pos" />
            </label>
            <label className="text-sm sm:col-span-2">
              <span className="mb-1 block font-medium text-slate-600">Catatan (opsional)</span>
              <input name="notes" className={inputClass} placeholder="Misal: tolong packing rapi" />
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Item Pesanan</h2>
          <ul className="mt-4 divide-y divide-slate-100">
            {items.map((item) => (
              <li key={item.productId} className="flex items-center justify-between py-3 text-sm">
                <span className="text-slate-700">
                  {item.name} <span className="text-slate-400">x{item.quantity}</span>
                </span>
                <span className="font-medium">{formatRupiah(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-900">Ringkasan Pesanan</h2>
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-slate-500">Subtotal</dt>
            <dd className="font-medium">{formatRupiah(totalPrice)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Ongkir</dt>
            <dd className="font-medium text-emerald-600">Gratis</dd>
          </div>
        </dl>
        <div className="mt-4 flex justify-between border-t border-slate-100 pt-4 text-base font-bold">
          <span>Total</span>
          <span className="text-indigo-600">{formatRupiah(totalPrice)}</span>
        </div>

        {state && !state.ok && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{state.error}</p>}

        <input type="hidden" name="cart" value={cartPayload} />

        <button
          type="submit"
          disabled={pending || !hydrated || items.length === 0}
          className="mt-6 w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {pending ? "Memproses..." : "Buat Pesanan"}
        </button>
      </aside>
    </form>
  );
}
