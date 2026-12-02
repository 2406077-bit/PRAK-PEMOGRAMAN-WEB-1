"use client";

import { useActionState } from "react";
import type { Product } from "@prisma/client";
import { createProduct, updateProduct, type ProductFormState } from "@/actions/products";

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";

export function ProductForm({ product, categories }: { product?: Product; categories: string[] }) {
  const isEdit = Boolean(product);
  const [state, formAction, pending] = useActionState<ProductFormState, FormData>(isEdit ? updateProduct : createProduct, null);

  return (
    <form action={formAction} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
      {product && <input type="hidden" name="id" value={product.id} />}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-600">Nama Produk *</span>
          <input name="name" required defaultValue={product?.name ?? ""} className={inputClass} />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-600">Slug</span>
          <input name="slug" defaultValue={product?.slug ?? ""} placeholder="otomatis dari nama" className={inputClass} />
        </label>
      </div>

      <label className="block text-sm">
        <span className="mb-1 block font-medium text-slate-600">Deskripsi</span>
        <textarea name="description" rows={4} defaultValue={product?.description ?? ""} className={inputClass} />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-600">Kategori *</span>
          <input name="category" required list="category-list" defaultValue={product?.category ?? ""} className={inputClass} />
          <datalist id="category-list">
            {categories.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-600">Gambar (URL / path)</span>
          <input name="image" defaultValue={product?.image ?? ""} placeholder="/products/xxx.svg" className={inputClass} />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-600">Harga (Rp) *</span>
          <input name="price" type="number" min={0} required defaultValue={product?.price ?? 0} className={inputClass} />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-600">Stok *</span>
          <input name="stock" type="number" min={0} required defaultValue={product?.stock ?? 0} className={inputClass} />
        </label>
      </div>

      {state?.error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{state.error}</p>}

      <div className="flex gap-3">
        <button type="submit" disabled={pending} className="rounded-lg bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300">
          {pending ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Tambah Produk"}
        </button>
      </div>
    </form>
  );
}
