import Link from "next/link";
import { ArrowRight, Globe2, Package, ShieldCheck, Sparkles, Store } from "lucide-react";

const categories = [
  { name: "Technology", detail: "Devices, accessories and useful gear", icon: "⌘" },
  { name: "Home & Living", detail: "Thoughtful finds for every space", icon: "⌂" },
  { name: "Fashion", detail: "Everyday style and accessories", icon: "✳" },
  { name: "Digital Downloads", detail: "Templates, guides and creative files", icon: "↗" }
];

const benefits = [
  {
    icon: Globe2,
    title: "A world of choice",
    description: "Explore independent sellers and products across supported markets."
  },
  {
    icon: ShieldCheck,
    title: "Trust comes first",
    description: "Clear seller information, transparent orders and safer account practices."
  },
  {
    icon: Package,
    title: "Physical and digital",
    description: "Shop shipped products or access eligible digital files after purchase."
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <div className="bg-slate-950 px-4 py-2 text-center text-xs font-medium tracking-wide text-slate-200">
        DISCOVER UNIQUE FINDS FROM INDEPENDENT SELLERS AROUND THE WORLD
      </div>

      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2" aria-label="MarketHub Global home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Store size={21} />
            </span>
            <span className="text-lg font-extrabold tracking-tight text-slate-950">
              MarketHub <span className="text-blue-600">Global</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
            <a href="#categories" className="transition hover:text-blue-600">Categories</a>
            <a href="#how-it-works" className="transition hover:text-blue-600">How it works</a>
            <a href="#sell" className="transition hover:text-blue-600">Sell with us</a>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/sign-in" className="hidden rounded-full px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100 sm:inline-flex">
              Sign in
            </Link>
            <Link href="/sell" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700">
              Start selling <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-white">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-100 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-indigo-100 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-2 md:py-28 lg:px-8">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
              <Sparkles size={14} /> Your marketplace, without borders
            </div>
            <h1 className="max-w-2xl text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Find something <span className="text-blue-600">remarkable.</span>
              <br />Sell to the world.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              MarketHub Global brings physical products and digital creations together in one simple place to discover, shop and grow.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/explore" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-blue-700">
                Explore marketplace <ArrowRight size={17} />
              </Link>
              <Link href="/sell" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:text-blue-700">
                Open a store
              </Link>
            </div>
            <p className="mt-5 text-xs text-slate-500">Built for supported countries and payment methods. Availability varies by location.</p>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-soft sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-600">MarketHub edit</p>
                  <p className="mt-1 text-lg font-extrabold text-slate-900">Made to be discovered</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">Global finds</span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="flex aspect-square flex-col justify-between rounded-2xl bg-gradient-to-br from-blue-100 via-sky-50 to-white p-4">
                  <span className="text-4xl">⌚</span>
                  <div><p className="font-bold text-slate-900">Everyday tech</p><p className="text-xs text-slate-500">Useful discoveries</p></div>
                </div>
                <div className="flex aspect-square flex-col justify-between rounded-2xl bg-gradient-to-br from-violet-100 via-fuchsia-50 to-white p-4">
                  <span className="text-4xl">✦</span>
                  <div><p className="font-bold text-slate-900">Digital goods</p><p className="text-xs text-slate-500">Ideas you can use</p></div>
                </div>
                <div className="flex aspect-square flex-col justify-between rounded-2xl bg-gradient-to-br from-amber-100 via-orange-50 to-white p-4">
                  <span className="text-4xl">⌂</span>
                  <div><p className="font-bold text-slate-900">Home favourites</p><p className="text-xs text-slate-500">Make it yours</p></div>
                </div>
                <div className="flex aspect-square flex-col justify-between rounded-2xl bg-gradient-to-br from-emerald-100 via-teal-50 to-white p-4">
                  <span className="text-4xl">◇</span>
                  <div><p className="font-bold text-slate-900">Independent brands</p><p className="text-xs text-slate-500">Shop small, think big</p></div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-slate-950 p-4 text-white">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10"><Globe2 size={20} /></div>
                <div><p className="text-sm font-bold">One place. Many possibilities.</p><p className="text-xs text-slate-300">Discover • Shop • Sell</p></div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-soft sm:block">
              <p className="text-xs font-bold text-slate-500">A marketplace for</p>
              <p className="text-sm font-extrabold text-slate-900">Physical + Digital</p>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-blue-600">Explore the marketplace</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Browse by category</h2>
          </div>
          <Link href="/explore" className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-800">View all categories <ArrowRight size={16} /></Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.name} href="/explore" className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl text-blue-700">{category.icon}</span>
              <h3 className="mt-5 font-extrabold text-slate-900 group-hover:text-blue-700">{category.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{category.detail}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-widest text-blue-600">A simpler way to trade</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">Made for buyers and sellers</h2>
            <p className="mt-4 leading-7 text-slate-600">A clear shopping experience for customers and practical tools for independent sellers.</p>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl bg-slate-50 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm"><Icon size={22} /></span>
                <h3 className="mt-5 text-lg font-extrabold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sell" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-widest text-blue-300">For independent sellers</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Your next customer could be anywhere.</h2>
              <p className="mt-4 leading-7 text-slate-300">Build your storefront, list your products and grow your reach as supported markets and payment services become available.</p>
            </div>
            <Link href="/sell" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-blue-50">Become a seller <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} MarketHub Global. All rights reserved.</p>
          <div className="flex flex-wrap gap-5"><Link href="/terms" className="hover:text-blue-700">Terms</Link><Link href="/privacy" className="hover:text-blue-700">Privacy</Link><Link href="/support" className="hover:text-blue-700">Support</Link></div>
        </div>
      </footer>
    </main>
  );
}