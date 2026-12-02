import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatRupiah } from "@/lib/format";
import { updateOrderStatus } from "@/actions/orders";
import { OrderStatusBadge, ORDER_STATUSES } from "@/components/order/OrderStatusBadge";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: { select: { name: true, email: true } }, _count: { select: { items: true } } },
  });

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">Pesanan ({orders.length})</h2>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">Pesanan</th>
              <th className="px-4 py-3 font-medium">Pelanggan</th>
              <th className="px-4 py-3 font-medium">Item</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Ubah Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="px-4 py-3">
                  <Link href={`/admin/orders/${o.id}`} className="font-medium text-slate-900 hover:text-indigo-600">
                    {o.orderNumber}
                  </Link>
                  <p className="text-xs text-slate-400">{new Date(o.createdAt).toLocaleDateString("id-ID")}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-slate-900">{o.user.name}</p>
                  <p className="text-xs text-slate-400">{o.user.email}</p>
                </td>
                <td className="px-4 py-3 text-slate-600">{o._count.items}</td>
                <td className="px-4 py-3 font-medium">{formatRupiah(o.total)}</td>
                <td className="px-4 py-3"><OrderStatusBadge status={o.status} /></td>
                <td className="px-4 py-3">
                  <form action={updateOrderStatus} className="flex items-center gap-2">
                    <input type="hidden" name="id" value={o.id} />
                    <select name="status" defaultValue={o.status} className="rounded-lg border border-slate-200 px-2 py-1.5 text-sm">
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <button type="submit" className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100">
                      Simpan
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
