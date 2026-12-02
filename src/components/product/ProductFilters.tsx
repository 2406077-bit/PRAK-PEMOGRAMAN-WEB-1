"use client";

import { useRouter, usePathname } from "next/navigation";
import { useState, useTransition } from "react";

type ProductFiltersProps = {
  q: string;
  category: string;
  sort: string;
  minPrice: string;
  maxPrice: string;
  categories: string[];
};

export function ProductFilters({ q, category, sort, minPrice, maxPrice, categories }: ProductFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();
  const [search, setSearch] = useState(q);

  function update(params: Record<string, string>) {
    const next = new URLSearchParams();
    const merged: Record<string, string> = { q, category, sort, minPrice, maxPrice, ...params };
    for (const [key, value] of Object.entries(merged)) {
      if (value && value !== "all") next.set(key, value);
    }
    startTransition(() => {
      router.replace(`${pathname}?${next.toString()}`);
    });
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          update({ q: search });
        }}
        className="flex gap-2"
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari produk..."
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-400"
        />
        <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
          Cari
        </button>
      </form>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-600">Kategori</span>
          <select
            value={category || "all"}
            onChange={(e) => update({ category: e.target.value === "all" ? "" : e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-400"
          >
            <option value="all">Semua Kategori</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-600">Urutkan</span>
          <select
            value={sort || "newest"}
            onChange={(e) => update({ sort: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-400"
          >
            <option value="newest">Terbaru</option>
            <option value="price-asc">Harga Termurah</option>
            <option value="price-desc">Harga Termahal</option>
            <option value="name">Nama A-Z</option>
          </select>
        </label>

        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-600">Harga Min (Rp)</span>
          <input
            type="number"
            min={0}
            value={minPrice}
            onChange={(e) => update({ minPrice: e.target.value })}
            placeholder="0"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-400"
          />
        </label>

        <label className="text-sm">
          <span className="mb-1 block font-medium text-slate-600">Harga Max (Rp)</span>
          <input
            type="number"
            min={0}
            value={maxPrice}
            onChange={(e) => update({ maxPrice: e.target.value })}
            placeholder="99999999"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-indigo-400"
          />
        </label>
      </div>
    </div>
  );
}
