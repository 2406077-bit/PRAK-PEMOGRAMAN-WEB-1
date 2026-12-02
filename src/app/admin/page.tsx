import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatRupiah } from "@/lib/format";
import { OrderStatusBadge } from "@/components/order/OrderStatusBadge";

export default async function AdminDashboardPage() {
  const [productCount, orderCount, userCount, revenue, recentOrders, lowStock] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.user.count(),
    prisma.order.aggregate({ _sum: { total: true }, where: { status: { not: "CANCELLED" } } }),
    prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 5, include: { _count: { select: { items: true } } } }),
    prisma.product.findMany({ where: { stock: { lte: 5 } }, orderBy: { stock: "asc" }, take: 5 }),
  ]);

  const totalRevenue = revenue._sum.total ?? 0;

  const stats = [
    { label: "Total Produk", value: productCount.toString() },
    { label: "Total Pesanan", value: orderCount.toString() },
    { label: "Total Pengguna", value: userCount.toString() },
    { label: "Pendapatan", value: formatRupiah(totalRevenue) },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Pesanan Terbaru</h2>
            <Link href="/admin/orders" className="text-sm font-semibold text-indigo-600 hover:underline">Lihat semua</Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="text-sm text-slate-500">Belum ada pesanan.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentOrders.map((o) => (
                <li key={o.id} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <Link href={`/admin/orders/${o.id}`} className="font-medium text-slate-900 hover:text-indigo-600">
                      {o.orderNumber}
                    </Link>
                    <p className="text-slate-500">{o.shippingName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatRupiah(o.total)}</p>
                    <OrderStatusBadge status={o.status} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold text-slate-900">Stok Menipis</h2>
            <Link href="/admin/products" className="text-sm font-semibold text-indigo-600 hover:underline">Kelola produk</Link>
          </div>
          {lowStock.length === 0 ? (
            <p className="text-sm text-slate-500">Semua stok aman.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {lowStock.map((p) => (
                <li key={p.id} className="flex items-center justify-between py-3 text-sm">
                  <span className="font-medium text-slate-900">{p.name}</span>
                  <span className={p.stock === 0 ? "font-semibold text-red-600" : "font-semibold text-amber-600"}>
                    {p.stock} tersisa
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
