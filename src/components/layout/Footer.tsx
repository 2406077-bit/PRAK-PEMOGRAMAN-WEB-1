import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-slate-900 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-lg font-bold text-white">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-600 text-white">R</span>
            Rio Store
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Toko online elegan dengan produk pilihan, harga bersaing, dan pengiriman cepat ke seluruh Indonesia.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">Belanja</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link href="/products" className="transition hover:text-white">Semua Produk</Link></li>
            <li><Link href="/products?sort=newest" className="transition hover:text-white">Produk Terbaru</Link></li>
            <li><Link href="/products?sort=price-asc" className="transition hover:text-white">Harga Termurah</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">Akun</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link href="/login" className="transition hover:text-white">Masuk</Link></li>
            <li><Link href="/register" className="transition hover:text-white">Daftar</Link></li>
            <li><Link href="/orders" className="transition hover:text-white">Riwayat Pesanan</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">Bantuan</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link href="/checkout" className="transition hover:text-white">Checkout</Link></li>
            <li><span>Pengiriman cepat</span></li>
            <li><span>Pembayaran aman</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Rio Store. All rights reserved.
      </div>
    </footer>
  );
}
