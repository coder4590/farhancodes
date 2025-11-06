import { HeroSection } from "@/components/home/hero-section";
import { PromoHighlights } from "@/components/home/promo-highlights";
import { ProductShowcase } from "@/components/home/product-showcase";
import { TrustSection } from "@/components/home/trust-section";
import { HowItWorksSection } from "@/components/home/how-it-works";
import { TestimonialsSection } from "@/components/home/testimonials-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <PromoHighlights />
      <ProductShowcase />
      <TrustSection />
      <HowItWorksSection />
      <TestimonialsSection />
    </>
  );
}
