import type { Metadata } from "next";
import CheckoutClient from "./CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your AUREL order — demo checkout, no payment is processed.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
