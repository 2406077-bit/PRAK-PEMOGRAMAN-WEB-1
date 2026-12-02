import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatRupiah } from "@/lib/format";
import { OrderStatusBadge } from "@/components/order/OrderStatusBadge";

function formatDate(date: Date): string {
  return new Date(date).toLocaleString("id-ID", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;

  const order = await prisma.order.findUnique({ where: { id }, include: { items: true } });
  if (!order) notFound();

  const isAdmin = user.role === "ADMIN";
  if (order.userId !== user.id && !isAdmin) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link href="/orders" className="text-sm font-medium text-indigo-600 hover:underline">
        ← Kembali ke riwayat
      </Link>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Pesanan {order.orderNumber}</h1>
            <p className="text-sm text-slate-500">{formatDate(order.createdAt)}</p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Info Pengiriman</h2>
            <p className="mt-2 text-sm text-slate-600">{order.shippingName}</p>
            <p className="text-sm text-slate-600">{order.shippingPhone}</p>
            <p className="text-sm text-slate-600">{order.shippingAddress}</p>
            {order.notes && <p className="mt-1 text-sm text-slate-500">Catatan: {order.notes}</p>}
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Ringkasan</h2>
            <dl className="mt-2 space-y-1 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Total item</dt>
                <dd>{order.items.reduce((s, i) => s + i.quantity, 0)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Ongkir</dt>
                <dd className="text-emerald-600">Gratis</dd>
              </div>
              <div className="flex justify-between font-bold">
                <dt>Total</dt>
                <dd className="text-indigo-600">{formatRupiah(order.total)}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-6">
          <h2 className="text-sm font-semibold text-slate-900">Item</h2>
          <ul className="mt-3 divide-y divide-slate-100">
            {order.items.map((item) => (
              <li key={item.id} className="flex items-center gap-4 py-3">
                <img src={item.image} alt={item.name} className="h-14 w-14 rounded-lg bg-slate-100 object-cover" />
                <div className="flex-1">
                  <p className="font-medium text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-500">
                    {formatRupiah(item.price)} x {item.quantity}
                  </p>
                </div>
                <p className="font-semibold text-slate-900">{formatRupiah(item.price * item.quantity)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
