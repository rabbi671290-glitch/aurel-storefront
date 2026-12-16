import type { Metadata } from "next";
import CartClient from "./CartClient";

export const metadata: Metadata = {
  title: "Shopping bag",
  description: "Review the pieces in your AUREL bag before checking out.",
};

export default function CartPage() {
  return <CartClient />;
}
