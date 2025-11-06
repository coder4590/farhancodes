import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  formatCurrency,
  getProductBySlug,
  giftCardProducts,
  type GiftCardProduct,
} from "@/data/products";
import { ProductPurchasePanel } from "@/components/products/product-purchase-panel";

interface ProductPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return giftCardProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product not found",
    };
  }

  return {
    title: product.seo.title,
    description: product.seo.description,
    keywords: product.seo.keywords,
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const { slug } = params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-gradient-to-b from-white via-slate-50 to-white pb-20 pt-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <nav className="text-xs font-medium text-slate-500" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="transition hover:text-slate-700">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/#catalog" className="transition hover:text-slate-700">
                Catalog
              </Link>
            </li>
            <li>/</li>
            <li className="text-slate-900">{product.name}</li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <ProductOverview product={product} />
          <ProductPurchasePanel product={product} />
        </div>

        <ProductLongForm product={product} />
      </div>
    </div>
  );
}

function ProductOverview({ product }: { product: GiftCardProduct }) {
  return (
    <section className="space-y-6 rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl shadow-slate-900/10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
        <div
          className="relative h-52 w-full overflow-hidden rounded-3xl border border-slate-100 lg:h-64 lg:w-72"
          style={{ background: product.cardBackground }}
        >
          <div className="absolute inset-0 bg-black/10" aria-hidden="true" />
          <div className="flex h-full flex-col justify-between p-6 text-white">
            <div className="text-xs uppercase tracking-[0.4em]">{product.region}</div>
            <div className="space-y-1">
              <p className="text-sm font-semibold uppercase text-white/80">Digital gift card</p>
              <h1 className="text-3xl font-bold">{product.brandGlyph}</h1>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-semibold text-slate-900">{product.name}</h1>
          <p className="mt-2 text-sm uppercase tracking-wide text-emerald-500">{product.subtitle}</p>
          <p className="mt-4 text-sm text-slate-600">{product.shortDescription}</p>

          <div className="mt-6 grid gap-2 text-sm text-slate-600">
            <div className="flex flex-wrap gap-3 text-xs uppercase tracking-wide text-slate-500">
              <span className="rounded-full bg-slate-100 px-3 py-1">{product.deliveryEstimate}</span>
              <span className="rounded-full bg-slate-100 px-3 py-1">Rating {product.rating.toFixed(1)}</span>
              <span className="rounded-full bg-slate-100 px-3 py-1">
                {product.reviewCount.toLocaleString()} verified reviews
              </span>
            </div>
            <ul className="grid gap-2 text-sm text-slate-700">
              {product.highlights.slice(0, 4).map((highlight) => (
                <li key={highlight} className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="grid gap-4 rounded-2xl border border-slate-100 bg-slate-50/80 p-5 text-sm text-slate-600 md:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">Availability</p>
          <p className="mt-1 font-semibold text-slate-900">{product.availability}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">Support</p>
          <p className="mt-1 font-semibold text-slate-900">{product.supportInfo}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">Region</p>
          <p className="mt-1 font-semibold text-slate-900">{product.region}</p>
        </div>
      </div>
    </section>
  );
}

function ProductLongForm({ product }: { product: GiftCardProduct }) {
  return (
    <section className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="space-y-10 rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-lg shadow-slate-900/10">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Why it&apos;s great</h2>
          <div className="mt-4 space-y-4 text-sm text-slate-600">
            {product.longDescription.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900">Key highlights</h3>
          <ul className="mt-4 grid gap-3 text-sm text-slate-600">
            {product.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div id="how-to-redeem">
          <h3 className="text-lg font-semibold text-slate-900">How to redeem</h3>
          <ol className="mt-4 space-y-3 text-sm text-slate-600">
            {product.howToRedeem.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-xs font-semibold text-white">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900">Helpful hints</h3>
          <ul className="mt-4 grid gap-2 text-sm text-slate-600">
            {product.helpfulHints.map((hint) => (
              <li key={hint} className="inline-flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-400" aria-hidden="true" />
                <span>{hint}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900">Frequently asked questions</h3>
          <div className="mt-4 space-y-4">
            {product.faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm">
                <h4 className="font-semibold text-slate-900">{faq.question}</h4>
                <div className="mt-2 space-y-2 text-slate-600">
                  {faq.answer.map((answer, index) => (
                    <p key={index}>{answer}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside className="space-y-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/10">
          <h3 className="text-lg font-semibold text-slate-900">Card snapshot</h3>
          <dl className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <dt>Lowest price</dt>
              <dd className="font-semibold text-slate-900">{formatCurrency(product.tiers[0].price)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Highest value</dt>
              <dd className="font-semibold text-slate-900">
                {formatCurrency(product.tiers[product.tiers.length - 1].value)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Delivery</dt>
              <dd>{product.deliveryEstimate}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Availability</dt>
              <dd>{product.availability}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-sm text-emerald-900">
          <h3 className="text-lg font-semibold">Need help redeeming?</h3>
          <p className="mt-2 text-sm">
            Our support team can walk you through the process step-by-step with screenshots for your platform.
          </p>
          <Link
            href="mailto:support@giftcardsupply.clone"
            className="mt-4 inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-600"
          >
            Contact support
          </Link>
        </div>
      </aside>
    </section>
  );
}

