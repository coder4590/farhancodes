import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { CartDrawer } from "@/components/cart/cart-drawer";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Providers } from "@/components/providers";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mygiftcardsupply-clone.example"),
  title: {
    default: "MyGiftCardSupply Clone | Instant Digital Gift Cards",
    template: "%s | MyGiftCardSupply Clone",
  },
  description:
    "Shop digital gift cards with instant email delivery. Gaming, streaming, retail, and food delivery codes verified worldwide.",
  keywords: [
    "digital gift cards",
    "instant delivery",
    "gaming gift codes",
    "streaming gift cards",
    "online gift card store",
  ],
  openGraph: {
    title: "MyGiftCardSupply Clone | Instant Digital Gift Cards",
    description:
      "Reimagined storefront inspired by MyGiftCardSupply with instant delivery and a modern shopping experience.",
    url: "https://mygiftcardsupply-clone.example",
    siteName: "MyGiftCardSupply Clone",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MyGiftCardSupply Clone",
    description:
      "Buy gaming, entertainment, and retail gift cards with instant delivery and 24/7 support.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-100 text-slate-900 antialiased`}
      >
        <Providers>
          <div className="relative flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <CartDrawer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
