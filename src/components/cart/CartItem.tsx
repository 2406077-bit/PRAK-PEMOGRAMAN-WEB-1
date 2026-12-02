"use client";

import Link from "next/link";
import { formatRupiah } from "@/lib/format";
import { useCart } from "@/components/cart/CartProvider";
import type { CartItem as CartItemType } from "@/lib/cart";

export function CartItem({ item }: { item: CartItemType }) {
  const { updateQuantity, removeItem } = useCart();
  const maxStock = item.stock > 0 ? item.stock : item.quantity;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
      <Link href={`/products/${item.slug}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
      </Link>

      <div className="flex-1">
        <Link href={`/products/${item.slug}`} className="font-semibold text-slate-900 hover:text-indigo-600">
          {item.name}
        </Link>
        <p className="mt-1 text-sm text-slate-500">{formatRupiah(item.price)} / item</p>
        {item.stock > 0 && item.stock < 5 && (
          <p className="mt-1 text-xs text-amber-600">Sisa stok {item.stock}</p>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <div className="flex items-center rounded-full border border-slate-200">
          <button
            type="button"
            aria-label="Kurangi jumlah"
            className="grid h-9 w-9 place-items-center text-slate-600 hover:bg-slate-100"
            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
          >
            -
          </button>
          <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
          <button
            type="button"
            aria-label="Tambah jumlah"
            className="grid h-9 w-9 place-items-center text-slate-600 hover:bg-slate-100 disabled:opacity-40"
            disabled={item.quantity >= maxStock}
            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
          >
            +
          </button>
        </div>

        <div className="w-28 text-right font-bold text-slate-900">{formatRupiah(item.price * item.quantity)}</div>

        <button
          type="button"
          aria-label="Hapus item"
          className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
          onClick={() => removeItem(item.productId)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14" />
            <path d="M10 11v6M14 11v6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
