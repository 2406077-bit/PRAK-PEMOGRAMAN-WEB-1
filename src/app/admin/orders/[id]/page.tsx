import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatRupiah } from "@/lib/format";
import { updateOrderStatus } from "@/actions/orders";
import { OrderStatusBadge, ORDER_STATUSES } from "@/components/order/OrderStatusBadge";

export default async function AdminOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true, user: { select: { name: true, email: true } } },
  });

  if (!order) notFound();

  return (
    <div className="space-y-6">
      <Link href="/admin/orders" className="text-sm font-medium text-indigo-600 hover:underline">← Kembali</Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{order.orderNumber}</h2>
            <p className="text-sm text-slate-500">{new Date(order.createdAt).toLocaleString("id-ID")}</p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>

        <form action={updateOrderStatus} className="mt-4 flex items-center gap-2">
          <input type="hidden" name="id" value={order.id} />
          <select name="status" defaultValue={order.status} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
            Ubah Status
          </button>
        </form>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="text-sm">
            <h3 className="font-semibold text-slate-900">Pelanggan</h3>
            <p className="mt-1 text-slate-600">{order.user.name}</p>
            <p className="text-slate-600">{order.user.email}</p>
          </div>
          <div className="text-sm">
            <h3 className="font-semibold text-slate-900">Pengiriman</h3>
            <p className="mt-1 text-slate-600">{order.shippingName}</p>
            <p className="text-slate-600">{order.shippingPhone}</p>
            <p className="text-slate-600">{order.shippingAddress}</p>
            {order.notes && <p className="text-slate-500">Catatan: {order.notes}</p>}
          </div>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-6">
          <h3 className="text-sm font-semibold text-slate-900">Item</h3>
          <ul className="mt-3 divide-y divide-slate-100">
            {order.items.map((item) => (
              <li key={item.id} className="flex items-center gap-4 py-3 text-sm">
                <img src={item.image} alt={item.name} className="h-12 w-12 rounded-lg bg-slate-100 object-cover" />
                <span className="flex-1 font-medium text-slate-900">{item.name}</span>
                <span className="text-slate-500">{formatRupiah(item.price)} x {item.quantity}</span>
                <span className="font-semibold">{formatRupiah(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-end text-base font-bold">
            Total: <span className="ml-2 text-indigo-600">{formatRupiah(order.total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
