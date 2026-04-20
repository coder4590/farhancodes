import { CreditCard, DownloadCloud, MailCheck } from "lucide-react";

const steps = [
  {
    title: "Choose your gift card",
    description:
      "Browse top brands and select the amount that fits your budget. Mix and match multiple cards in one order.",
    icon: DownloadCloud,
    badge: "Step 1",
  },
  {
    title: "Checkout securely",
    description:
      "Pay with any major card or cryptocurrency. All transactions are encrypted and verified in real-time.",
    icon: CreditCard,
    badge: "Step 2",
  },
  {
    title: "Instant delivery",
    description:
      "Receive your code within minutes via email and in your account dashboard. Redeem right away or gift it later.",
    icon: MailCheck,
    badge: "Step 3",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-3 text-center">
          <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
            How it works
          </span>
          <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">Get your digital gift card in three steps</h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-600">
            From purchase to redemption, the process is streamlined for speed and security. No waiting, no risk—just
            instant codes ready to use worldwide.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.title}
              className="relative flex h-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5"
            >
              <div className="inline-flex items-center gap-2 self-start rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-600">
                {step.badge}
              </div>
              <step.icon className="h-8 w-8 text-emerald-500" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
              <p className="text-sm text-slate-600">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

