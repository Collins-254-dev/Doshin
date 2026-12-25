import Link from "next/link";
import { signUp } from "@/app/auth/actions";

type PageProps = { searchParams: Promise<{ error?: string; success?: string }> };

export default async function SignUpPage({ searchParams }: PageProps) {
  const params = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <Link href="/" className="text-sm font-bold text-blue-700">← MarketHub Global</Link>
        <h1 className="mt-8 text-3xl font-black tracking-tight text-slate-950">Create your account</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">Join as a buyer. You can apply to become a seller later.</p>
        {params.error ? <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">{params.error}</p> : null}
        {params.success ? <p role="status" className="mt-5 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{params.success}</p> : null}
        <form action={signUp} className="mt-7 space-y-4">
          <label className="block text-sm font-semibold text-slate-700">Full name
            <input name="fullName" type="text" autoComplete="name" maxLength={100} required className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
          </label>
          <label className="block text-sm font-semibold text-slate-700">Email address
            <input name="email" type="email" autoComplete="email" required className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
          </label>
          <label className="block text-sm font-semibold text-slate-700">Password
            <input name="password" type="password" autoComplete="new-password" minLength={8} required className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
            <span className="mt-1 block text-xs font-normal text-slate-500">Use at least 8 characters.</span>
          </label>
          <button type="submit" className="w-full rounded-full bg-blue-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700">Create account</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">Already registered? <Link href="/sign-in" className="font-bold text-blue-700 hover:underline">Sign in</Link></p>
        <p className="mt-5 text-center text-xs leading-5 text-slate-400">Email verification is required. Do not reuse another website's password.</p>
      </section>
    </main>
  );
}