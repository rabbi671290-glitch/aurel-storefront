import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div
      className="container"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "16px",
        maxWidth: "560px",
        paddingBlock: "clamp(72px, 11vw, 160px)",
        textAlign: "center",
      }}
    >
      <p className="eyebrow eyebrow--plain">404 — Page not found</p>
      <h1 className="display" style={{ fontSize: "clamp(44px, 7vw, 84px)", lineHeight: 0.92 }}>
        Lost in the <em>wardrobe.</em>
      </h1>
      <p style={{ maxWidth: "380px", color: "var(--ink-soft)", lineHeight: 1.7 }}>
        The page you&apos;re looking for has been moved, retired, or never
        existed. The collection, however, is right this way.
      </p>
      <div style={{ marginTop: "10px" }}>
        <Link href="/shop" className="btn">
          Shop the collection
        </Link>
      </div>
    </div>
  );
}
