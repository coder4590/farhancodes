import { supportiveTestimonials } from "@/data/products";

export function TestimonialsSection() {
  return (
    <section id="reviews" className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-3 text-center">
          <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-600">
            4.9 average rating
          </span>
          <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">Loved by customers worldwide</h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-600">
            Real stories from shoppers who rely on instant delivery and verified codes for gaming, entertainment, travel,
            and gifting.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {supportiveTestimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-lg shadow-slate-900/5"
            >
              <blockquote className="text-sm text-slate-600">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 text-sm text-slate-700">
                <p className="font-semibold text-slate-900">{testimonial.name}</p>
                <p>{testimonial.location}</p>
                <p className="mt-1 text-xs text-slate-500">
                  Favorite cards: {testimonial.productIds.map((id) => prettyProductName(id)).join(", ")}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function prettyProductName(productId: string) {
  switch (productId) {
    case "steam-wallet":
      return "Steam";
    case "playstation-plus":
      return "PlayStation";
    case "amazon-us":
      return "Amazon";
    case "itunes-us":
      return "Apple iTunes";
    case "google-play":
      return "Google Play";
    default:
      return "Gift Card";
  }
}

