"use client";

import { ShoppingBag } from "lucide-react";

import { useCart } from "@/providers/cart-provider";
import { cn } from "@/lib/utils";

interface CartToggleProps {
  variant?: "default" | "ghost";
  className?: string;
}

export function CartToggle({ variant = "default", className }: CartToggleProps) {
  const { summary, openCart } = useCart();

  const hasItems = summary.itemCount > 0;

  return (
    <button
      type="button"
      onClick={openCart}
      className={cn(
        "relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition",
        variant === "default" &&
          "bg-slate-900 text-white shadow-lg shadow-slate-900/10 hover:bg-slate-800",
        variant === "ghost" &&
          "bg-white/80 text-slate-900 ring-1 ring-slate-200/70 backdrop-blur hover:bg-white",
        className
      )}
      aria-label={hasItems ? `View cart with ${summary.itemCount} items` : "View cart"}
    >
      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
      <span>Cart</span>
      <span
        className={cn(
          "grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-white px-1 text-xs font-semibold text-slate-900 transition",
          !hasItems && "opacity-70"
        )}
      >
        {summary.itemCount}
      </span>
    </button>
  );
}

