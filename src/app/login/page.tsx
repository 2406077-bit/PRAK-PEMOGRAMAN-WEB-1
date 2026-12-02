import { LoginForm } from "@/components/auth/LoginForm";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const sp = await searchParams;
  const next = sp.next ?? "/";

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Masuk</h1>
      <p className="mt-2 text-slate-500">Masuk ke akun Rio Store kamu.</p>
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
        <LoginForm next={next} />
      </div>
    </div>
  );
}
