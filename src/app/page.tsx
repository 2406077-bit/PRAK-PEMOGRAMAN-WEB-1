import { existsSync } from "fs";
import path from "path";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/product/ProductCard";

export default async function HomePage() {
  const hasHeroImage = existsSync(path.join(process.cwd(), "public", "hero.jpg"));
  const [featured, latest, categoryRows] = await Promise.all([
    prisma.product.findMany({ orderBy: { createdAt: "asc" }, take: 4 }),
    prisma.product.findMany({ orderBy: { createdAt: "desc" }, take: 4 }),
    prisma.product.findMany({ distinct: ["category"], select: { category: true }, orderBy: { category: "asc" } }),
  ]);

  const categories = categoryRows.map((c) => c.category);

  return (
    <div>
      <section className="bg-indigo-600 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-block rounded-full bg-indigo-500 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
              Toko Online Terpercaya
            </span>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              Belanja kebutuhanmu dengan harga terbaik di Rio Store
            </h1>
            <p className="mt-5 max-w-lg text-lg text-indigo-100">
              Ribuan produk pilihan mulai dari elektronik, fashion, aksesoris, hingga kebutuhan rumah tangga.
              Pengiriman cepat dan pembayaran aman.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="rounded-full bg-white px-7 py-3.5 font-semibold text-indigo-600 shadow-sm transition hover:bg-indigo-50 active:scale-[0.98]">
                Lihat Semua Produk
              </Link>
              <Link href="/products?sort=price-asc" className="rounded-full bg-gold-500 px-7 py-3.5 font-semibold text-slate-900 shadow-sm transition hover:bg-gold-600 active:scale-[0.98]">
                Harga Termurah
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            {hasHeroImage ? (
              <img
                src="/hero.jpg"
                alt="Rio Store"
                className="aspect-[3/2] w-full rounded-3xl object-cover shadow-xl"
              />
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-indigo-500 p-5">
                  <p className="text-3xl font-bold">13+</p>
                  <p className="text-sm text-indigo-100">Produk pilihan</p>
                </div>
                <div className="rounded-2xl bg-indigo-500 p-5">
                  <p className="text-3xl font-bold">6</p>
                  <p className="text-sm text-indigo-100">Kategori</p>
                </div>
                <div className="rounded-2xl bg-indigo-500 p-5">
                  <p className="text-3xl font-bold">100%</p>
                  <p className="text-sm text-indigo-100">Pembayaran aman</p>
                </div>
                <div className="rounded-2xl bg-indigo-500 p-5">
                  <p className="text-3xl font-bold">24/7</p>
                  <p className="text-sm text-indigo-100">Dukungan</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Kategori Populer</h2>
            <p className="text-slate-500">Temukan produk sesuai kebutuhanmu</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/products?category=${encodeURIComponent(category)}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 text-center transition hover:border-indigo-300 hover:shadow-md"
            >
              <p className="font-semibold text-slate-800">{category}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Produk Pilihan</h2>
            <p className="text-slate-500">Rekomendasi untukmu</p>
          </div>
          <Link href="/products" className="text-sm font-semibold text-indigo-600 hover:underline">
            Lihat semua
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Produk Terbaru</h2>
            <p className="text-slate-500">Baru masuk ke toko</p>
          </div>
          <Link href="/products?sort=newest" className="text-sm font-semibold text-indigo-600 hover:underline">
            Lihat semua
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {latest.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6">
        <div className="rounded-3xl bg-indigo-600 px-8 py-12 text-center text-white">
          <h2 className="text-2xl font-bold">Siap belanja di Rio Store?</h2>
          <p className="mt-2 text-indigo-100">Daftar gratis untuk melacak pesananmu.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/register" className="rounded-full bg-white px-6 py-3 font-semibold text-indigo-600 hover:bg-indigo-50">
              Daftar Sekarang
            </Link>
            <Link href="/products" className="rounded-full bg-indigo-500 px-6 py-3 font-semibold text-white hover:bg-indigo-400">
              Mulai Belanja
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
