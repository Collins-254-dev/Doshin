import Link from "next/link";
import { redirect } from "next/navigation";
import { signOut } from "@/app/auth/actions";
import { createClient } from "@/lib/supabase/server";

export default async function AccountPage() {
  let supabase;
  try {
    supabase = await createClient();
  } catch {
    redirect("/sign-in?error=Account%20services%20are%20not%20configured%20yet.");
  }
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");

  const { data: profile } = await supabase.from("profiles")
    .select("full_name,email,role,country_code").eq("id", user.id).maybeSingle();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <section className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <Link href="/" className="text-sm font-bold text-blue-700">← MarketHub Global</Link>
        <h1 className="mt-8 text-3xl font-black text-slate-950">Your account</h1>
        <p className="mt-2 text-slate-600">You are signed in.</p>
        <dl className="mt-8 space-y-4 rounded-2xl bg-slate-50 p-5 text-sm">
          <div><dt className="font-semibold text-slate-500">Name</dt><dd className="mt-1 font-bold text-slate-900">{profile?.full_name ?? "Not added"}</dd></div>
          <div><dt className="font-semibold text-slate-500">Email</dt><dd className="mt-1 font-bold text-slate-900">{profile?.email ?? user.email}</dd></div>
          <div><dt className="font-semibold text-slate-500">Account type</dt><dd className="mt-1 font-bold capitalize text-slate-900">{profile?.role ?? "buyer"}</dd></div>
        </dl>
        <p className="mt-6 text-sm leading-6 text-slate-500">Orders, saved items, seller tools and profile editing will be added in later stages.</p>
        <form action={signOut} className="mt-8"><button type="submit" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50">Sign out</button></form>
      </section>
    </main>
  );
}