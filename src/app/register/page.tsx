import { RegisterForm } from "@/components/auth/RegisterForm";

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const sp = await searchParams;
  const next = sp.next ?? "/";

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Daftar</h1>
      <p className="mt-2 text-slate-500">Buat akun gratis untuk mulai belanja.</p>
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
        <RegisterForm next={next} />
      </div>
    </div>
  );
}
