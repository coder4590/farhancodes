import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";

import { promoHighlights } from "@/data/products";

export function PromoHighlights() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 lg:px-8" aria-label="Featured promotions">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-emerald-500">Exclusive offers</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">This week&apos;s highlights</h2>
        </div>
        <Link
          href="/#catalog"
          className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:border-slate-300 md:inline-flex"
        >
          View all cards
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {promoHighlights.map((promo) => (
          <article key={promo.title} className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-800 p-6 text-white shadow-xl">
            <div className="absolute right-6 top-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-wide">
              <Flame className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              {promo.eyebrow}
            </div>
            <h3 className="mt-10 text-lg font-semibold">{promo.title}</h3>
            <p className="mt-3 text-sm text-slate-200">{promo.description}</p>
            <Link
              href={promo.href}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-white/25"
            >
              {promo.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

