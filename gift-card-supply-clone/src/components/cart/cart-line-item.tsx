"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";

import type { CartItemDetailed } from "@/providers/cart-provider";
import { useCart } from "@/providers/cart-provider";
import { cn } from "@/lib/utils";

interface CartLineItemProps {
  item: CartItemDetailed;
}

export function CartLineItem({ item }: CartLineItemProps) {
  const { setQuantity, removeItem } = useCart();

  const disableDecrement = item.quantity <= 1;

  return (
    <li className="flex gap-4 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm">
      <div
        className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/40 shadow-inner"
        style={{ background: item.product?.cardBackground ?? "#334155" }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-white/10" />
        <span className="absolute bottom-2 left-2 text-sm font-semibold text-white">
          {item.product?.brandGlyph ?? "GC"}
        </span>
      </div>

      <div className="flex-1 text-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link
              href={`/products/${item.product?.slug ?? ""}`}
              className="text-sm font-semibold text-slate-900 hover:underline"
            >
              {item.product?.name ?? "Gift Card"}
            </Link>
            <p className="text-xs text-slate-500">{item.tier?.label ?? ""}</p>
            <p className="mt-1 text-xs text-slate-400">SKU {item.tier?.sku}</p>
          </div>
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label={`Remove ${item.product?.name ?? "item"} from cart`}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1 text-xs font-medium shadow-inner">
            <button
              type="button"
              onClick={() => setQuantity(item.id, item.quantity - 1)}
              className={cn(
                "rounded-full p-1 transition",
                disableDecrement
                  ? "cursor-not-allowed text-slate-300"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-700"
              )}
              aria-label="Decrease quantity"
              disabled={disableDecrement}
            >
              <Minus className="h-3 w-3" aria-hidden="true" />
            </button>
            <span className="min-w-[2rem] text-center text-sm text-slate-900">{item.quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(item.id, item.quantity + 1)}
              className="rounded-full p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
              aria-label="Increase quantity"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>

          <div className="text-right">
            <p className="font-semibold text-slate-900">{item.lineTotalLabel}</p>
            <p className="text-xs text-slate-400">
              {item.unitPriceLabel} each
            </p>
          </div>
        </div>
      </div>
    </li>
  );
}

