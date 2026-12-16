import type { Metadata } from "next";
import { Suspense } from "react";
import ShopClient from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "The full AUREL collection — small-batch tops, bottoms, outerwear and accessories in natural fibres.",
};

function ShopFallback() {
  return (
    <div className="container" style={{ paddingBlock: "96px 128px" }}>
      <p className="eyebrow">The collection</p>
      <p className="serif" style={{ fontSize: "32px", marginTop: "16px" }}>
        Loading the collection…
      </p>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopFallback />}>
      <ShopClient />
    </Suspense>
  );
}
