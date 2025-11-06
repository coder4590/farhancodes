"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Clock3, Star } from "lucide-react";

import type { GiftCardProduct, GiftCardTier } from "@/data/products";
import { formatCurrency } from "@/data/products";
import { useCart } from "@/providers/cart-provider";
import { cn } from "@/lib/utils";

interface GiftCardTileProps {
  product: GiftCardProduct;
}

export function GiftCardTile({ product }: GiftCardTileProps) {
  const defaultTier = useMemo<GiftCardTier>(() => {
    return product.tiers.find((tier) => tier.isPopular) ?? product.tiers[0];
  }, [product.tiers]);

  const [selectedTier, setSelectedTier] = useState<GiftCardTier>(defaultTier);
  const { addItem } = useCart();

  const handleAddToCart = () => {
    if (!selectedTier) return;
    addItem(product.id, selectedTier.id, 1);
  };

  return (
    <article
      className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-xl shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-2xl"
    >
      <div>
        <div className="flex items-start gap-4">
          <div
            className="relative h-20 w-32 shrink-0 overflow-hidden rounded-2xl border border-slate-100"
            style={{ background: product.cardBackground }}
          >
            <div className="absolute inset-0 bg-black/10" aria-hidden="true" />
            <div className="flex h-full flex-col justify-between p-4 text-sm font-semibold text-white">
              <span>{product.brandGlyph}</span>
              <span className="text-xs uppercase tracking-wide">{product.region}</span>
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-slate-900">{product.name}</h3>
            <p className="mt-1 text-xs uppercase tracking-wide text-emerald-500">{product.subtitle}</p>
            <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1 text-slate-700">
                <Star className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                {product.rating.toFixed(1)} ({product.reviewCount.toLocaleString()} reviews)
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock3 className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                {product.deliveryEstimate}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-5 text-sm text-slate-600">{product.shortDescription}</p>

        <div className="mt-6 grid gap-2 text-xs text-slate-500">
          {product.trustBadges.slice(0, 3).map((badge) => (
            <div key={badge} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
              <BadgeCheck className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              <span className="text-slate-600">{badge}</span>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold text-slate-900">Select amount</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.tiers.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedTier(tier)}
                className={cn(
                  "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition",
                  tier.id === selectedTier.id
                    ? "border-slate-900 bg-slate-900 text-white shadow-lg shadow-slate-900/20"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                )}
              >
                <div className="flex flex-col text-left">
                  <span>{tier.label}</span>
                  <span className="text-xs font-normal text-slate-600">{formatCurrency(tier.price)}</span>
                </div>
                {tier.isPopular && (
                  <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-600">
                    Popular
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <button
          type="button"
          onClick={handleAddToCart}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
        >
          Add to cart ({formatCurrency(selectedTier.price)})
        </button>

        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-300"
        >
          View product details
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

