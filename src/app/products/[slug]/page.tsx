import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { formatRupiah } from "@/lib/format";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { ProductCard } from "@/components/product/ProductCard";

export async function generateStaticParams() {
  const products = await prisma.product.findMany({ select: { slug: true } });
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return { title: "Produk tidak ditemukan" };
  return { title: `${product.name} - Rio Store`, description: product.description };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });

  if (!product) notFound();

  const related = await prisma.product.findMany({
    where: { category: product.category, NOT: { id: product.id } },
    take: 4,
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav className="mb-6 text-sm text-slate-500">
        <Link href="/" className="hover:text-indigo-600">Beranda</Link>
        <span className="mx-2">/</span>
        <Link href="/products" className="hover:text-indigo-600">Produk</Link>
        <span className="mx-2">/</span>
        <span className="text-slate-700">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </div>

        <div>
          <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
            {product.category}
          </span>
          <h1 className="mt-3 text-3xl font-bold text-slate-900">{product.name}</h1>
          <p className="mt-4 text-3xl font-extrabold text-indigo-600">{formatRupiah(product.price)}</p>

          <p className="mt-2 text-sm">
            {product.stock > 0 ? (
              <span className="text-emerald-600">Stok tersedia: {product.stock}</span>
            ) : (
              <span className="text-red-600">Stok habis</span>
            )}
          </p>

          <p className="mt-6 leading-relaxed text-slate-600">{product.description}</p>

          <div className="mt-8 max-w-xs">
            <AddToCartButton
              product={{
                id: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                image: product.image,
                stock: product.stock,
              }}
            />
          </div>

          <ul className="mt-8 space-y-2 text-sm text-slate-500">
            <li>Pengiriman cepat ke seluruh Indonesia</li>
            <li>Pembayaran aman</li>
            <li>Garansi pengembalian 7 hari</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold text-slate-900">Produk Serupa</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
