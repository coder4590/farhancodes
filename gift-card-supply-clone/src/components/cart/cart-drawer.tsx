"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight, Lock, X } from "lucide-react";

import { CartLineItem } from "@/components/cart/cart-line-item";
import { useCart } from "@/providers/cart-provider";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const { items, summary, isOpen, closeCart } = useCart();

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (isOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
    return;
  }, [isOpen]);

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm transition-opacity",
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={closeCart}
        aria-hidden={!isOpen}
      />

      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col border-l border-slate-200 bg-slate-50/95 shadow-2xl backdrop-blur-lg transition-transform",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
        aria-hidden={!isOpen}
        aria-live="polite"
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-white/90 px-6 py-5">
          <div>
            <p className="text-sm font-semibold text-slate-900">Shopping Cart</p>
            <p className="text-xs text-slate-500">{summary.itemCount} item(s) ready for instant delivery</p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close cart"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-sm text-slate-500">
              <p className="text-base font-semibold text-slate-700">Your cart is waiting</p>
              <p className="mt-2 max-w-sm">
                Add a gift card to see it appear here with instant delivery details and checkout ready to go.
              </p>
              <Link
                href="/#catalog"
                onClick={closeCart}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/20"
              >
                Browse gift cards
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <CartLineItem key={item.id} item={item} />
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-slate-200 bg-white/90 px-6 py-6">
          <div className="space-y-3 text-sm text-slate-700">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">{summary.subtotalLabel}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Processing fee</span>
              <span>{summary.processingFeeLabel}</span>
            </div>
            <div className="flex items-center justify-between border-t border-dashed border-slate-200 pt-3 text-base font-semibold text-slate-900">
              <span>Order total</span>
              <span>{summary.totalLabel}</span>
            </div>
          </div>

          <Link
            href="/checkout"
            onClick={closeCart}
            className={cn(
              "mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-600",
              items.length === 0 && "pointer-events-none opacity-60"
            )}
          >
            Proceed to secure checkout
            <Lock className="h-4 w-4" aria-hidden="true" />
          </Link>

          <p className="mt-3 text-center text-xs text-slate-500">
            Delivery is instant after payment confirmation. Need help? <a href="mailto:support@giftcardsupply.clone" className="font-semibold text-slate-800">Contact support</a>
          </p>
        </div>
      </aside>
    </>
  );
}

