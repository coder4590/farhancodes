import Link from "next/link";
import { ArrowRight, Clock, Gift, ShieldCheck, Sparkles } from "lucide-react";

import { CartToggle } from "@/components/cart/cart-toggle";
import { giftCardProducts, heroSpotlightIds } from "@/data/products";

const heroStats = [
  { value: "250k+", label: "Verified customers" },
  { value: "60s", label: "Average delivery time" },
  { value: "180+", label: "Countries served" },
];

export function HeroSection() {
  const spotlightProducts = heroSpotlightIds
    .map((id) => giftCardProducts.find((product) => product.id === id))
    .filter(Boolean);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.12),_transparent_45%)]" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-4 pb-16 pt-24 md:px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8">
        <div className="w-full lg:w-1/2">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600 shadow-sm shadow-slate-900/5">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
            Instant delivery on every order
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Digital gift cards delivered <span className="text-transparent bg-gradient-to-r from-emerald-500 to-sky-500 bg-clip-text">in seconds</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-slate-600 sm:text-lg">
            Shop the most popular gaming, entertainment, and retail gift cards with instant email delivery, verified
            codes, and concierge support. Trusted worldwide since 2012.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#catalog"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition hover:bg-slate-800"
            >
              Shop best sellers
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#how-it-works"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-400"
            >
              See how it works
            </Link>
          </div>

          <div className="mt-10 grid gap-4 text-sm text-slate-600 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white/80 p-4 text-center shadow-sm">
                <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-full lg:w-1/2">
          <div className="absolute -left-32 top-10 hidden h-72 w-72 rounded-full bg-emerald-100 blur-3xl lg:block" aria-hidden="true" />
          <div className="absolute -right-12 -top-12 hidden h-64 w-64 rounded-full bg-sky-100 blur-3xl lg:block" aria-hidden="true" />

          <div className="relative rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl shadow-slate-900/10 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-emerald-500">Instant order preview</p>
                <h2 className="mt-2 text-lg font-semibold text-slate-900">Ready to send in under a minute</h2>
              </div>
              <CartToggle variant="ghost" />
            </div>

            <div className="mt-6 grid gap-4">
              {spotlightProducts.map((product) => (
                <article
                  key={product!.id}
                  className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-900/90 p-4 text-white shadow-lg"
                >
                  <div
                    className="h-16 w-16 shrink-0 rounded-2xl border border-white/20"
                    style={{ background: product!.cardBackground }}
                  >
                    <div className="flex h-full items-end justify-start p-3 text-sm font-semibold">
                      {product!.brandGlyph}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold">{product!.name}</h3>
                    <p className="text-xs text-slate-300">{product!.subtitle}</p>
                    <p className="mt-2 text-xs uppercase tracking-wide text-emerald-300">Instant delivery</p>
                  </div>
                  <Link
                    href={`/products/${product!.slug}`}
                    className="rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-white/20"
                  >
                    View
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-6 grid gap-4 rounded-2xl border border-slate-200 bg-white/95 p-4 text-sm text-slate-600 shadow-inner">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                <span>Codes verified from official distributors</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-amber-500" aria-hidden="true" />
                <span>Delivery confirmation emails in under two minutes</span>
              </div>
              <div className="flex items-center gap-3">
                <Gift className="h-4 w-4 text-sky-500" aria-hidden="true" />
                <span>Gift-ready templates for friends and family</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

