import type { Metadata } from "next";
import { Suspense } from "react";
import SuccessClient from "./SuccessClient";

export const metadata: Metadata = {
  title: "Order confirmed",
  description: "Thank you for your AUREL order.",
};

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ paddingBlock: "96px 128px", textAlign: "center" }}>
          <p className="eyebrow eyebrow--plain">Order confirmed</p>
        </div>
      }
    >
      <SuccessClient />
    </Suspense>
  );
}
