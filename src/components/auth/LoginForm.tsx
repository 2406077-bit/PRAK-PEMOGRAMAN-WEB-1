"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login, type AuthState } from "@/actions/auth";

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";

export function LoginForm({ next }: { next: string }) {
  const [state, formAction, pending] = useActionState<AuthState, FormData>(login, null);

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="next" value={next} />

      <label className="block text-sm">
        <span className="mb-1 block font-medium text-slate-600">Email</span>
        <input name="email" type="email" required autoComplete="email" className={inputClass} placeholder="kamu@email.com" />
      </label>

      <label className="block text-sm">
        <span className="mb-1 block font-medium text-slate-600">Password</span>
        <input name="password" type="password" required autoComplete="current-password" className={inputClass} placeholder="********" />
      </label>

      {state?.error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
      >
        {pending ? "Memproses..." : "Masuk"}
      </button>

      <p className="text-center text-sm text-slate-500">
        Belum punya akun?{" "}
        <Link href="/register" className="font-semibold text-indigo-600 hover:underline">
          Daftar
        </Link>
      </p>
    </form>
  );
}
