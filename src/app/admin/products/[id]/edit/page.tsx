import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getProductCategories } from "@/lib/categories";
import { ProductForm } from "@/components/admin/ProductForm";

export default async function AdminEditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, categories] = await Promise.all([prisma.product.findUnique({ where: { id } }), getProductCategories()]);

  if (!product) notFound();

  return (
    <div>
      <div className="mb-6">
        <Link href="/admin/products" className="text-sm font-medium text-indigo-600 hover:underline">← Kembali</Link>
        <h2 className="mt-2 text-xl font-bold text-slate-900">Edit Produk</h2>
      </div>
      <ProductForm product={product} categories={categories} />
    </div>
  );
}
