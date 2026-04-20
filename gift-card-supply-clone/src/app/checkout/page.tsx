import type { Metadata } from "next";

import { CheckoutScreen } from "@/components/checkout/checkout-screen";

export const metadata: Metadata = {
  title: "Secure Checkout | MyGiftCardSupply Clone",
  description:
    "Complete your digital gift card purchase with encrypted checkout and instant email delivery.",
};

export default function CheckoutPage() {
  return <CheckoutScreen />;
}

