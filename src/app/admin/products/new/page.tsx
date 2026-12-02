import Link from "next/link";
import { getProductCategories } from "@/lib/categories";
import { ProductForm } from "@/components/admin/ProductForm";

export default async function AdminNewProductPage() {
  const categories = await getProductCategories();

  return (
    <div>
      <div className="mb-6">
        <Link href="/admin/products" className="text-sm font-medium text-indigo-600 hover:underline">← Kembali</Link>
        <h2 className="mt-2 text-xl font-bold text-slate-900">Tambah Produk</h2>
      </div>
      <ProductForm categories={categories} />
    </div>
  );
}
