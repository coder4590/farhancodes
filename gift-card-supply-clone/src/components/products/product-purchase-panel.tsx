"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Check, Plus, Minus, ShieldCheck } from "lucide-react";

import type { GiftCardProduct, GiftCardTier } from "@/data/products";
import { formatCurrency } from "@/data/products";
import { useCart } from "@/providers/cart-provider";
import { cn } from "@/lib/utils";

interface ProductPurchasePanelProps {
  product: GiftCardProduct;
}

export function ProductPurchasePanel({ product }: ProductPurchasePanelProps) {
  const router = useRouter();
  const { addItem, openCart } = useCart();

  const defaultTier = useMemo<GiftCardTier>(() => {
    return product.tiers.find((tier) => tier.isPopular) ?? product.tiers[0];
  }, [product.tiers]);

  const [selectedTier, setSelectedTier] = useState<GiftCardTier>(defaultTier);
  const [quantity, setQuantity] = useState(1);

  const total = selectedTier.price * quantity;

  const handleAddToCart = () => {
    addItem(product.id, selectedTier.id, quantity);
    openCart();
  };

  const handleBuyNow = () => {
    addItem(product.id, selectedTier.id, quantity);
    router.push("/checkout");
  };

  const adjustQuantity = (delta: number) => {
    setQuantity((prev) => Math.min(99, Math.max(1, prev + delta)));
  };

  return (
    <aside className="sticky top-28 space-y-6 rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-xl shadow-slate-900/10">
      <div>
        <p className="text-xs uppercase tracking-wide text-emerald-500">Instant delivery</p>
        <h3 className="mt-2 text-xl font-semibold text-slate-900">Select amount</h3>
        <p className="mt-1 text-xs text-slate-500">Delivered to your email within minutes.</p>
      </div>

      <div className="grid gap-3">
        {product.tiers.map((tier) => {
          const isSelected = tier.id === selectedTier.id;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setSelectedTier(tier)}
              className={cn(
                "flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition",
                isSelected
                  ? "border-slate-900 bg-slate-900 text-white shadow-lg shadow-slate-900/20"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
              )}
            >
              <div>
                <p className="text-sm font-semibold">
                  {tier.label}
                  {tier.savingsLabel && (
                    <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-600">
                      {tier.savingsLabel}
                    </span>
                  )}
                </p>
                <p className="text-xs text-slate-400">SKU {tier.sku}</p>
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold">
                <span>{formatCurrency(tier.price)}</span>
                {isSelected && <Check className="h-4 w-4" aria-hidden="true" />}
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
        <p className="flex items-center justify-between">
          <span>Amount selected</span>
          <span className="font-semibold">{formatCurrency(selectedTier.price)}</span>
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span>Quantity</span>
          <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-3 py-1">
            <button
              type="button"
              onClick={() => adjustQuantity(-1)}
              className="rounded-full p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="min-w-[2rem] text-center font-semibold text-slate-900">{quantity}</span>
            <button
              type="button"
              onClick={() => adjustQuantity(1)}
              className="rounded-full p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <p className="mt-4 flex items-center justify-between text-base font-semibold text-slate-900">
          <span>Total due</span>
          <span>{formatCurrency(total)}</span>
        </p>
      </div>

      <div className="grid gap-3">
        <button
          type="button"
          onClick={handleAddToCart}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600"
        >
          Add to cart
        </button>
        <button
          type="button"
          onClick={handleBuyNow}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-300"
        >
          Buy now
        </button>
      </div>

      <ul className="grid gap-3 text-xs text-slate-500">
        <li className="inline-flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" /> Genuine digital codes guaranteed
        </li>
        <li className="inline-flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" /> Free replacement if a code fails
        </li>
        <li className="inline-flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" /> Since 2012 with 250k+ customers
        </li>
      </ul>
    </aside>
  );
}

