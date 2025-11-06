"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { CheckCircle2, Lock, ShieldCheck } from "lucide-react";

import { useCart } from "@/providers/cart-provider";
import { cn } from "@/lib/utils";

export function CheckoutScreen() {
  const router = useRouter();
  const { items, summary, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center gap-6 text-center">
        <ShieldCheck className="h-12 w-12 text-emerald-500" aria-hidden="true" />
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Your cart is empty</h1>
          <p className="mt-2 text-sm text-slate-600">
            Add a gift card to your cart before heading to checkout. Digital codes arrive instantly after payment.
          </p>
        </div>
        <Link
          href="/#catalog"
          className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/10"
        >
          Browse gift cards
        </Link>
      </div>
    );
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (items.length === 0) return;
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setOrderPlaced(true);
      clearCart();
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.setTimeout(() => {
        router.push("/");
      }, 2400);
    }, 1800);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-12 md:px-6 lg:px-8">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-wide text-emerald-500">Secure payment</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Checkout</h1>
        <p className="mt-2 text-sm text-slate-600">
          Codes are delivered instantly after successful payment. Need help? Email{" "}
          <a href="mailto:support@giftcardsupply.clone" className="font-semibold text-slate-900">
            support@giftcardsupply.clone
          </a>
          .
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-emerald-600">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          256-bit encrypted checkout
        </div>
      </div>

      {orderPlaced && (
        <div className="mb-8 flex items-center gap-4 rounded-3xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-900">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          <div>
            <p className="font-semibold">Order placed!</p>
            <p className="mt-1 text-xs text-emerald-700">
              A confirmation email is on the way. You will be redirected to the storefront shortly.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-8">
          <CheckoutSection
            title="Contact details"
            subtitle="We'll send your digital codes to this email address."
          >
            <div className="grid gap-4 md:grid-cols-2">
              <LabeledField label="First name" id="firstName" required />
              <LabeledField label="Last name" id="lastName" required />
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <LabeledField label="Email" id="email" type="email" placeholder="you@example.com" required />
              <LabeledField label="Phone" id="phone" type="tel" placeholder="+1 555 123 4567" />
            </div>
          </CheckoutSection>

          <CheckoutSection
            title="Payment method"
            subtitle="All transactions are encrypted and monitored to prevent fraud."
          >
            <fieldset className="grid gap-4 md:grid-cols-2">
              <LabeledField
                label="Card number"
                id="cardNumber"
                placeholder="1234 5678 9012 3456"
                autoComplete="cc-number"
                required
              />
              <LabeledField
                label="Name on card"
                id="cardName"
                placeholder="Full name"
                autoComplete="cc-name"
                required
              />
            </fieldset>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <LabeledField label="Expiry" id="expiry" placeholder="MM/YY" autoComplete="cc-exp" required />
              <LabeledField label="CVC" id="cvc" placeholder="123" autoComplete="cc-csc" required />
              <LabeledField label="ZIP" id="zip" placeholder="90210" autoComplete="postal-code" required />
            </div>
            <div className="mt-6 grid gap-4">
              <CheckboxField id="saveCard" defaultChecked>
                Save this card for faster checkout next time
              </CheckboxField>
              <CheckboxField id="subscribe">
                Email me new gift card deals and release alerts
              </CheckboxField>
            </div>
          </CheckoutSection>

          <CheckoutSection
            title="Billing address"
            subtitle="Use the same address as your payment method for instant approval."
          >
            <div className="grid gap-4">
              <LabeledField
                label="Street"
                id="street"
                placeholder="123 Gift Card Ave"
                autoComplete="street-address"
                required
              />
              <div className="grid gap-4 md:grid-cols-2">
                <LabeledField label="City" id="city" autoComplete="address-level2" required />
                <LabeledField label="State / Province" id="state" autoComplete="address-level1" required />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <LabeledField label="Postal code" id="postal" autoComplete="postal-code" required />
                <LabeledField label="Country" id="country" placeholder="United States" autoComplete="country" required />
              </div>
            </div>
          </CheckoutSection>
        </div>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-lg shadow-slate-900/10">
            <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>
            <ul className="mt-4 space-y-4">
              {items.map((item) => (
                <li key={item.id} className="flex items-start justify-between gap-3 text-sm text-slate-600">
                  <div>
                    <p className="font-semibold text-slate-900">{item.product?.name}</p>
                    <p className="text-xs text-slate-500">{item.tier?.label} · Qty {item.quantity}</p>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{item.lineTotalLabel}</p>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>{summary.subtotalLabel}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Processing fee</span>
                <span>{summary.processingFeeLabel}</span>
              </div>
              <div className="flex items-center justify-between border-t border-dashed border-slate-200 pt-3 text-base font-semibold text-slate-900">
                <span>Total due</span>
                <span>{summary.totalLabel}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || items.length === 0}
              className={cn(
                "mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600",
                (isSubmitting || items.length === 0) && "pointer-events-none opacity-60"
              )}
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              {isSubmitting ? "Processing..." : "Place secure order"}
            </button>

            <p className="mt-3 text-center text-xs text-slate-500">
              By placing your order you agree to our
              <Link href="#" className="ml-1 font-semibold text-slate-900">
                terms of service
              </Link>
              .
            </p>
          </div>

          <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5 text-xs text-emerald-900">
            <p className="font-semibold">Delivery guarantee</p>
            <p className="mt-2">
              If a code fails to redeem we&apos;ll replace it or refund you immediately. Our support team is online 24/7 to
              help troubleshoot.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}

interface LabeledFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}

function LabeledField({ label, id, type = "text", required, ...props }: LabeledFieldProps) {
  return (
    <label htmlFor={id} className="grid gap-1 text-sm text-slate-600">
      <span className="font-medium text-slate-900">
        {label}
        {required && <span className="ml-1 text-emerald-500">*</span>}
      </span>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 shadow-inner shadow-slate-900/5 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
        {...props}
      />
    </label>
  );
}

interface CheckboxFieldProps {
  id: string;
  defaultChecked?: boolean;
  children: ReactNode;
}

function CheckboxField({ id, defaultChecked, children }: CheckboxFieldProps) {
  return (
    <label htmlFor={id} className="flex items-center gap-3 text-sm text-slate-600">
      <input
        id={id}
        name={id}
        type="checkbox"
        defaultChecked={defaultChecked}
        className="h-4 w-4 rounded border-slate-300 text-emerald-500 focus:ring-emerald-500"
      />
      {children}
    </label>
  );
}

interface CheckoutSectionProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

function CheckoutSection({ title, subtitle, children }: CheckoutSectionProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-lg shadow-slate-900/10">
      <header className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
      </header>
      {children}
    </section>
  );
}


