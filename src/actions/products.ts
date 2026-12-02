"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/format";

export type ProductFormState = { error?: string } | null;

function parseIntField(value: FormDataEntryValue | null, fallback = 0): number {
  const num = Math.floor(Number(value ?? fallback));
  return Number.isFinite(num) ? num : fallback;
}

function readProductFields(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const image = String(formData.get("image") ?? "").trim() || "/product-placeholder.svg";
  const price = parseIntField(formData.get("price"));
  const stock = parseIntField(formData.get("stock"));
  const rawSlug = String(formData.get("slug") ?? "").trim();
  const slug = slugify(rawSlug || name);
  return { name, description, category, image, price, stock, slug };
}

export async function createProduct(prevState: ProductFormState, formData: FormData): Promise<ProductFormState> {
  await requireAdmin();

  const data = readProductFields(formData);
  if (!data.name) return { error: "Nama produk wajib diisi." };
  if (!data.slug) return { error: "Slug tidak valid." };
  if (!data.category) return { error: "Kategori wajib diisi." };
  if (data.price < 0) return { error: "Harga tidak boleh negatif." };
  if (data.stock < 0) return { error: "Stok tidak boleh negatif." };

  const existing = await prisma.product.findUnique({ where: { slug: data.slug } });
  if (existing) return { error: "Slug sudah digunakan." };

  await prisma.product.create({ data });

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function updateProduct(prevState: ProductFormState, formData: FormData): Promise<ProductFormState> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { error: "ID produk tidak valid." };

  const data = readProductFields(formData);
  if (!data.name) return { error: "Nama produk wajib diisi." };
  if (!data.slug) return { error: "Slug tidak valid." };
  if (!data.category) return { error: "Kategori wajib diisi." };
  if (data.price < 0) return { error: "Harga tidak boleh negatif." };
  if (data.stock < 0) return { error: "Stok tidak boleh negatif." };

  const current = await prisma.product.findUnique({ where: { id } });
  if (!current) return { error: "Produk tidak ditemukan." };

  const slugOwner = await prisma.product.findUnique({ where: { slug: data.slug } });
  if (slugOwner && slugOwner.id !== id) return { error: "Slug sudah digunakan." };

  await prisma.product.update({ where: { id }, data });

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath(`/products/${data.slug}`);
  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function deleteProduct(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "").trim();
  if (!id) return;

  await prisma.product.delete({ where: { id } });

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/products");
}
