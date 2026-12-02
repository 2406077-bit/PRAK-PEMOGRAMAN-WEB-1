const STATUS: Record<string, { label: string; className: string }> = {
  PENDING: { label: "Menunggu", className: "bg-amber-100 text-amber-700" },
  PROCESSING: { label: "Diproses", className: "bg-blue-100 text-blue-700" },
  SHIPPED: { label: "Dikirim", className: "bg-indigo-100 text-indigo-700" },
  DELIVERED: { label: "Selesai", className: "bg-emerald-100 text-emerald-700" },
  CANCELLED: { label: "Dibatalkan", className: "bg-red-100 text-red-700" },
};

export function OrderStatusBadge({ status }: { status: string }) {
  const s = STATUS[status] ?? { label: status, className: "bg-slate-100 text-slate-700" };
  return <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${s.className}`}>{s.label}</span>;
}

export const ORDER_STATUSES = Object.keys(STATUS);
