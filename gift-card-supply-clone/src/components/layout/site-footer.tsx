import Link from "next/link";

import { footerLinks } from "@/data/products";

const legalLinks = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Accessibility", href: "#" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-100" id="support">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-4 md:px-6 lg:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-white text-base font-semibold text-slate-900">
              MG
            </div>
            <div>
              <h3 className="text-lg font-semibold">MyGiftCardSupply Clone</h3>
              <p className="text-sm text-slate-300">Digital gift cards, delivered in seconds.</p>
            </div>
          </div>
          <p className="mt-6 max-w-lg text-sm text-slate-300">
            This experience recreates the feel of the MyGiftCardSupply storefront with instant delivery, verified
            codes, and global support. Browse top brands, gaming credit, streaming gift cards, and more—all delivered
            via email 24/7.
          </p>
          <div className="mt-6 grid gap-3 text-sm text-slate-200">
            <p>Email: <a href="mailto:support@giftcardsupply.clone" className="font-semibold text-white">support@giftcardsupply.clone</a></p>
            <p>Phone: <a href="tel:+18880001212" className="font-semibold text-white">+1 (888) 000-1212</a></p>
            <p>Instant digital delivery worldwide</p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-200">Shop</h4>
          <ul className="mt-4 grid gap-3 text-sm text-slate-300">
            {footerLinks.shop.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-200">Company</h4>
          <ul className="mt-4 grid gap-3 text-sm text-slate-300">
            {footerLinks.company.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-200">Support</h4>
          <ul className="mt-4 grid gap-3 text-sm text-slate-300">
            {footerLinks.support.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-2xl bg-slate-800/60 p-4 text-xs text-slate-300">
            <p className="font-semibold text-white">Security Guarantee</p>
            <p className="mt-2">
              Every code is sourced through authorized distributors and delivered via encrypted, automated systems to
              keep your purchase safe.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-700/60">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 text-xs text-slate-400 md:flex-row md:items-center md:justify-between md:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} MyGiftCardSupply Clone. All rights reserved for demonstration purposes.</p>
          <div className="flex flex-wrap items-center gap-4">
            {legalLinks.map((link) => (
              <Link key={link.label} href={link.href} className="transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

