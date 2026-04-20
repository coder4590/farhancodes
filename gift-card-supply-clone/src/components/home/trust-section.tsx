import { Globe, Headphones, ShieldCheck, Zap } from "lucide-react";

import { trustSignals } from "@/data/products";

const iconMap = {
  zap: Zap,
  shield: ShieldCheck,
  globe: Globe,
  headset: Headphones,
} as const;

export function TrustSection() {
  return (
    <section className="bg-slate-900 py-16" id="about">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-wide text-emerald-300">Why customers choose us</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Genuine digital gift cards with concierge-level support
            </h2>
            <p className="mt-4 max-w-2xl text-sm text-slate-300">
              Every order is verified by automation and humans to ensure you receive a valid code fast. From checkout to
              redemption, our team is on standby if you need help. We&apos;ve served buyers in more than 180 countries and
              maintain one of the highest customer satisfaction scores in the industry.
            </p>

            <dl className="mt-10 grid gap-4 text-sm text-slate-200 md:grid-cols-2">
              {trustSignals.map((signal) => {
                const Icon = iconMap[signal.icon as keyof typeof iconMap] ?? ShieldCheck;
                return (
                  <div
                    key={signal.title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-inner shadow-black/20"
                  >
                    <Icon className="h-5 w-5 text-emerald-300" aria-hidden="true" />
                    <dt className="mt-3 text-base font-semibold text-white">{signal.title}</dt>
                    <dd className="mt-2 text-slate-300">{signal.description}</dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 text-white shadow-2xl">
            <div className="absolute -top-20 -right-24 h-56 w-56 rounded-full bg-emerald-400/30 blur-3xl" aria-hidden="true" />
            <h3 className="text-lg font-semibold">Guaranteed delivery promise</h3>
            <p className="mt-4 text-sm text-slate-200">
              If a code doesn&apos;t work, we&apos;ll replace it instantly or refund you. 99.7% of orders arrive within 60
              seconds of purchase.
            </p>

            <div className="mt-6 grid gap-4 text-sm">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                <p className="text-xs uppercase tracking-wide text-emerald-200">Average response time</p>
                <p className="mt-1 text-2xl font-semibold">Under 8 minutes</p>
                <p className="mt-1 text-xs text-slate-200">Email support 7 days a week</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                <p className="text-xs uppercase tracking-wide text-emerald-200">Fraud prevention</p>
                <p className="mt-1 text-2xl font-semibold">Multi-layer verification</p>
                <p className="mt-1 text-xs text-slate-200">AI + human review for every order</p>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/10 p-4 text-xs text-slate-200">
              <p>
                “Great service. I received my Steam code within a minute and support was friendly when I had a question
                about region locks.”
              </p>
              <p className="mt-3 font-semibold text-white">— Verified Trustpilot reviewer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

