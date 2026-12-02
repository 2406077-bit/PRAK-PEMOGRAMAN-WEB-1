import { prisma } from "@/lib/prisma";

export async function getProductCategories(): Promise<string[]> {
  const rows = await prisma.product.findMany({ distinct: ["category"], select: { category: true }, orderBy: { category: "asc" } });
  return rows.map((r) => r.category);
}
