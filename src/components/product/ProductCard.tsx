import Link from "next/link";
import type { Product } from "@prisma/client";
import { formatRupiah } from "@/lib/format";
import { AddToCartButton } from "@/components/product/AddToCartButton";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-slate-100">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          />
          {product.stock <= 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
              Stok Habis
            </span>
          )}
        </div>
        <div className="px-5 pt-5">
          <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-600">
            {product.category}
          </span>
          <h3 className="mt-3 line-clamp-2 text-lg font-semibold text-slate-900 transition group-hover:text-indigo-600">
            {product.name}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm text-slate-500">{product.description}</p>
          <p className="mt-4 text-xl font-bold text-indigo-600">{formatRupiah(product.price)}</p>
        </div>
      </Link>
      <div className="mt-auto px-5 pb-5 pt-4">
        <AddToCartButton product={product} />
      </div>
    </div>
  );
}
