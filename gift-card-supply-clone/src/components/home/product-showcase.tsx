import { GiftCardTile } from "@/components/cards/gift-card-tile";
import {
  categoryOrder,
  featuredProductIds,
  giftCardProducts,
  type GiftCardCategory,
} from "@/data/products";

const sectionAnchors: Record<GiftCardCategory, string> = {
  Retail: "retail",
  Gaming: "gaming",
  Streaming: "streaming",
  Mobile: "mobile",
  Software: "software",
  "Food & Delivery": "food",
};

export function ProductShowcase() {
  const featuredProducts = featuredProductIds
    .map((id) => giftCardProducts.find((product) => product.id === id))
    .filter(Boolean);

  const catalogByCategory = categoryOrder
    .map((category) => ({
      category,
      products: giftCardProducts.filter((product) => product.category === category),
    }))
    .filter((entry) => entry.products.length > 0);

  return (
    <section id="catalog" className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-3 text-center">
          <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-600">
            Today&apos;s top sellers
          </span>
          <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">Best-selling digital gift cards</h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-600">
            Choose from premium gaming, entertainment, retail, and food delivery gift cards. Every code is sourced from
            official partners and delivered instantly.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {featuredProducts.map((product) => (
            <GiftCardTile key={product!.id} product={product!} />
          ))}
        </div>

        {catalogByCategory.map(({ category, products }) => (
          <div key={category} id={sectionAnchors[category]} className="mt-16">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-slate-900">{category} gift cards</h3>
                <p className="mt-2 text-sm text-slate-600">
                  {getCategoryTagline(category)}
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <GiftCardTile key={product.id} product={product} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function getCategoryTagline(category: GiftCardCategory) {
  switch (category) {
    case "Gaming":
      return "Top up game wallets, subscriptions, and digital content across every console.";
    case "Streaming":
      return "Cover your favorite streaming plans with prepaid credit and no commitments.";
    case "Retail":
      return "Send instant buying power for e-commerce, essentials, and universal spending.";
    case "Mobile":
      return "Load app stores and mobile subscriptions for Apple, Google, and more.";
    case "Food & Delivery":
      return "Treat friends and family to dinner, groceries, and doorstep convenience.";
    case "Software":
      return "Secure productivity and software licenses with instant digital access.";
    default:
      return "Browse handpicked cards with instant email delivery.";
  }
}

