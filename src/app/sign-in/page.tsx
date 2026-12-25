import Link from "next/link";
import { signIn } from "@/app/auth/actions";

type PageProps = { searchParams: Promise<{ error?: string; message?: string }> };

export default async function SignInPage({ searchParams }: PageProps) {
  const params = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <Link href="/" className="text-sm font-bold text-blue-700">← MarketHub Global</Link>
        <h1 className="mt-8 text-3xl font-black tracking-tight text-slate-950">Welcome back</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">Sign in to manage your MarketHub account.</p>
        {params.error ? <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">{params.error}</p> : null}
        {params.message ? <p role="status" className="mt-5 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{params.message}</p> : null}
        <form action={signIn} className="mt-7 space-y-4">
          <label className="block text-sm font-semibold text-slate-700">Email address
            <input name="email" type="email" autoComplete="email" required className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
          </label>
          <label className="block text-sm font-semibold text-slate-700">Password
            <input name="password" type="password" autoComplete="current-password" required className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
          </label>
          <button type="submit" className="w-full rounded-full bg-blue-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700">Sign in</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">New to MarketHub? <Link href="/sign-up" className="font-bold text-blue-700 hover:underline">Create an account</Link></p>
        <p className="mt-5 text-center text-xs leading-5 text-slate-400">Account services become available after the Supabase project is configured.</p>
      </section>
    </main>
  );
}