"use server";

import crypto from "crypto";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

export type OrderResult =
  | { ok: true; orderId: string }
  | { ok: false; error: string }
  | null;

type IncomingCartItem = { productId?: unknown; quantity?: unknown };

function generateOrderNumber(): string {
  const time = Date.now().toString(36).toUpperCase();
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `RIO-${time}-${rand}`;
}

export async function placeOrder(prevState: OrderResult, formData: FormData): Promise<OrderResult> {
  const user = await requireUser();

  const shippingName = String(formData.get("shippingName") ?? "").trim();
  const shippingPhone = String(formData.get("shippingPhone") ?? "").trim();
  const shippingAddress = String(formData.get("shippingAddress") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();
  const rawCart = String(formData.get("cart") ?? "[]");

  if (!shippingName) return { ok: false, error: "Nama penerima wajib diisi." };
  if (!shippingPhone) return { ok: false, error: "Nomor telepon wajib diisi." };
  if (!shippingAddress) return { ok: false, error: "Alamat pengiriman wajib diisi." };

  let parsedCart: IncomingCartItem[];
  try {
    parsedCart = JSON.parse(rawCart) as IncomingCartItem[];
  } catch {
    return { ok: false, error: "Keranjang tidak valid." };
  }

  if (!Array.isArray(parsedCart) || parsedCart.length === 0) {
    return { ok: false, error: "Keranjang kosong." };
  }

  const quantities = new Map<string, number>();
  for (const entry of parsedCart) {
    if (typeof entry.productId !== "string") continue;
    const qty = Math.floor(Number(entry.quantity));
    if (!Number.isFinite(qty) || qty < 1) continue;
    quantities.set(entry.productId, (quantities.get(entry.productId) ?? 0) + qty);
  }

  if (quantities.size === 0) return { ok: false, error: "Keranjang kosong." };

  const ids = Array.from(quantities.keys());
  const products = await prisma.product.findMany({ where: { id: { in: ids } } });
  const productById = new Map(products.map((p) => [p.id, p]));

  const orderItems: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }[] = [];

  let total = 0;

  for (const [productId, requestedQty] of quantities) {
    const product = productById.get(productId);
    if (!product) return { ok: false, error: "Ada produk yang tidak ditemukan." };
    const quantity = Math.min(requestedQty, product.stock);
    if (product.stock < requestedQty) {
      return { ok: false, error: `Stok produk "${product.name}" tidak mencukupi.` };
    }
    total += product.price * quantity;
    orderItems.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.image,
    });
  }

  const orderNumber = generateOrderNumber();

  const order = await prisma.$transaction(async (tx) => {
    const created = await tx.order.create({
      data: {
        orderNumber,
        userId: user.id,
        status: "PENDING",
        total,
        shippingName,
        shippingPhone,
        shippingAddress,
        notes: notes || null,
        items: { create: orderItems },
      },
    });

    for (const item of orderItems) {
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    return created;
  });

  revalidatePath("/orders");
  revalidatePath("/admin/orders");
  revalidatePath("/products");

  return { ok: true, orderId: order.id };
}
