"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";
import { logout } from "@/actions/auth";
import type { SafeUser } from "@/lib/auth";

export function Navbar({ user }: { user: SafeUser | null }) {
  const { totalItems } = useCart();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "Beranda" },
    { href: "/products", label: "Produk" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-indigo-600">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-600 text-white">R</span>
          <span className="hidden sm:inline">Rio Store</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-slate-600 hover:text-indigo-600">
              {l.label}
            </Link>
          ))}
        </nav>

        <form action="/products" method="GET" className="ml-auto hidden max-w-xs flex-1 md:block">
          <input
            name="q"
            placeholder="Cari produk..."
            className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          />
        </form>

        <div className="ml-auto flex items-center gap-3 md:ml-0">
          <Link href="/cart" className="relative rounded-full p-2 text-slate-600 hover:bg-slate-100" aria-label="Keranjang">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-indigo-600 px-1 text-xs font-semibold text-white">
                {totalItems}
              </span>
            )}
          </Link>

          <div className="hidden items-center gap-3 md:flex">
            {user ? (
              <>
                {user.role === "ADMIN" && (
                  <Link href="/admin" className="text-sm font-medium text-slate-600 hover:text-indigo-600">
                    Admin
                  </Link>
                )}
                <Link href="/orders" className="text-sm font-medium text-slate-600 hover:text-indigo-600">
                  Pesanan
                </Link>
                <span className="text-sm text-slate-500">Hai, {user.name.split(" ")[0]}</span>
                <form action={logout}>
                  <button className="rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100">
                    Keluar
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-indigo-600">
                  Masuk
                </Link>
                <Link href="/register" className="rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-700">
                  Daftar
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <form action="/products" method="GET" className="mb-4">
            <input
              name="q"
              placeholder="Cari produk..."
              className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none focus:border-indigo-400"
            />
          </form>
          <nav className="flex flex-col gap-3">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm font-medium text-slate-700" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <Link href="/cart" className="text-sm font-medium text-slate-700" onClick={() => setOpen(false)}>
              Keranjang ({totalItems})
            </Link>
            {user ? (
              <>
                <Link href="/orders" className="text-sm font-medium text-slate-700" onClick={() => setOpen(false)}>
                  Pesanan Saya
                </Link>
                {user.role === "ADMIN" && (
                  <Link href="/admin" className="text-sm font-medium text-slate-700" onClick={() => setOpen(false)}>
                    Admin Dashboard
                  </Link>
                )}
                <form action={logout}>
                  <button className="w-full rounded-full border border-slate-200 px-4 py-1.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-100">
                    Keluar
                  </button>
                </form>
              </>
            ) : (
              <div className="flex gap-3">
                <Link href="/login" className="rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium text-slate-700">
                  Masuk
                </Link>
                <Link href="/register" className="rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white">
                  Daftar
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
