"use client";

import { useState } from "react";
import Link from "next/link";
import GarmentArt from "./GarmentArt";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products";
import styles from "./product-card.module.css";

export default function ProductCard({ product }: { product: Product }) {
  const [colorIndex, setColorIndex] = useState(0);
  const color = product.colors[colorIndex];

  return (
    <article className={styles.card}>
      <Link
        href={`/product/${product.slug}`}
        className="art-frame"
        aria-label={`${product.badge ? `${product.badge}. ` : ""}${product.name} in ${color.name} — ${formatPrice(product.price)}`}
      >
        {product.badge && <span className="badge">{product.badge}</span>}
        <GarmentArt
          type={product.art}
          color={color.hex}
          bg={product.artBg}
          label={product.name}
          colorName={color.name}
        />
      </Link>

      <div className={styles.meta}>
        <div className={styles.row}>
          <h3>
            <Link href={`/product/${product.slug}`}>{product.name}</Link>
          </h3>
          <span className={styles.price}>{formatPrice(product.price)}</span>
        </div>
        <p className={styles.category}>{product.category}</p>

        <div className={styles.swatches}>
          {product.colors.map((option, index) => (
            <button
              key={option.name}
              type="button"
              className={`${styles.swatch} ${index === colorIndex ? styles.swatchActive : ""}`}
              style={{ backgroundColor: option.hex }}
              aria-label={`Preview ${product.name} in ${option.name}`}
              aria-pressed={index === colorIndex}
              onMouseEnter={() => setColorIndex(index)}
              onFocus={() => setColorIndex(index)}
              onClick={() => setColorIndex(index)}
            />
          ))}
          <span className={styles.colorName}>{color.name}</span>
        </div>
      </div>
    </article>
  );
}
