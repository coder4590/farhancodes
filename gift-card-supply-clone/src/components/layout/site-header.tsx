"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  Clock,
  Headphones,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";

import { CartToggle } from "@/components/cart/cart-toggle";
import { cn } from "@/lib/utils";

const topHighlights = [
  {
    icon: ShieldCheck,
    label: "Genuine codes only",
  },
  {
    icon: Clock,
    label: "Instant digital delivery",
  },
  {
    icon: Headphones,
    label: "24/7 email support",
  },
];

const primaryLinks = [
  { href: "/#catalog", label: "Shop All" },
  { href: "/#gaming", label: "Gaming" },
  { href: "/#streaming", label: "Streaming" },
  { href: "/#retail", label: "Retail" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#reviews", label: "Reviews" },
];

const supportLinks = [
  { label: "Help Center", href: "mailto:support@giftcardsupply.clone" },
  { label: "+1 (888) 000-1212", href: "tel:+18880001212" },
];

export function SiteHeader() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 shadow-sm shadow-slate-900/5 backdrop-blur">
      <div className="border-b border-slate-100 bg-slate-900 text-slate-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-2 text-xs md:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Star className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <p className="font-semibold uppercase tracking-[0.2em]">Trusted by 250k+ customers</p>
          </div>
          <ul className="hidden items-center gap-4 md:flex">
            {topHighlights.map((item) => (
              <li key={item.label} className="flex items-center gap-2 text-slate-200">
                <item.icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
          <div className="hidden items-center gap-3 text-slate-200 lg:flex">
            {supportLinks.map((link) => (
              <Link key={link.label} href={link.href} className="transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-4 md:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="rounded-full p-2 text-slate-600 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 md:hidden"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <Link href="/" className="flex items-center gap-2 text-left">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-slate-900 text-sm font-semibold text-white">
              MG
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
                MyGiftCardSupply Clone
              </span>
              <span className="text-xs text-slate-500">Instant digital gift cards worldwide</span>
            </div>
          </Link>

          <form className="hidden flex-1 items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm shadow-sm md:flex">
            <Search className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              name="search"
              placeholder="Search for a brand, game, or region"
              className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400"
              aria-label="Search gift cards"
            />
            <button
              type="submit"
              className="rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white"
            >
              Search
            </button>
          </form>

          <div className="ml-auto hidden items-center gap-5 md:flex">
            <div className="flex flex-col text-right text-xs text-slate-500">
              <span>Call or WhatsApp</span>
              <a href="tel:+18880001212" className="flex items-center justify-end gap-1 text-sm font-semibold text-slate-900">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" /> +1 (888) 000-1212
              </a>
            </div>
            <CartToggle />
          </div>
        </div>

        <nav className="mt-4 hidden items-center justify-between rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 shadow-sm md:flex">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 text-slate-900">
              <span>Shop Gift Cards</span>
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </Link>
            {primaryLinks.map((link) => (
              <Link key={link.label} href={link.href} className="transition hover:text-slate-900">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <span className="inline-flex items-center gap-2 text-slate-700">
              <ShieldCheck className="h-4 w-4 text-emerald-500" /> Secure checkout
            </span>
            <span className="inline-flex items-center gap-2 text-slate-700">
              <Clock className="h-4 w-4 text-amber-500" /> Instant delivery
            </span>
          </div>
        </nav>
      </div>

      <div
        className={cn(
          "fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm transition-opacity md:hidden",
          mobileNavOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
        aria-hidden={!mobileNavOpen}
        onClick={() => setMobileNavOpen(false)}
      />

      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] transform bg-white shadow-xl transition-transform md:hidden",
          mobileNavOpen ? "translate-x-0" : "-translate-x-full"
        )}
        aria-hidden={!mobileNavOpen}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4">
          <div className="flex flex-col text-sm font-semibold text-slate-900">
            Menu
            <span className="text-xs font-normal text-slate-500">Browse digital gift cards</span>
          </div>
          <button
            type="button"
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 px-4 py-6">
          <form className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm shadow-sm">
            <Search className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              name="mobile-search"
              placeholder="Search gift cards"
              className="w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-400"
            />
          </form>

          <div className="grid gap-4">
            {primaryLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900"
                onClick={() => setMobileNavOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="rounded-2xl bg-slate-900 px-4 py-5 text-slate-100">
            <p className="text-sm font-semibold">Need help?</p>
            <p className="mt-1 text-xs text-slate-200">Reach out anytime and we&apos;ll walk you through redemption.</p>
            <a
              href="tel:+18880001212"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900"
            >
              <Phone className="h-4 w-4" aria-hidden="true" /> +1 (888) 000-1212
            </a>
          </div>

          <div className="pt-2">
            <CartToggle className="w-full justify-center" variant="ghost" />
          </div>
        </div>
      </div>
    </header>
  );
}

