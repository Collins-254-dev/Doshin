import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";

type ComingSoonProps = {
  title: string;
  description: string;
  note?: string;
};

export function ComingSoon({ title, description, note }: ComingSoonProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-16">
      <section className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-soft sm:p-12">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
          <Construction size={26} />
        </span>
        <p className="mt-6 text-xs font-extrabold uppercase tracking-widest text-blue-600">MarketHub Global</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950">{title}</h1>
        <p className="mt-4 leading-7 text-slate-600">{description}</p>
        {note ? <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm leading-6 text-amber-900">{note}</p> : null}
        <Link href="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
          <ArrowLeft size={16} /> Back to home
        </Link>
      </section>
    </main>
  );
}