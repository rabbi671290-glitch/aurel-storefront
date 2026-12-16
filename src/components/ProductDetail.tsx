"use client";

import { useState } from "react";
import Link from "next/link";
import GarmentArt from "./GarmentArt";
import QuantityStepper from "./QuantityStepper";
import { useCart } from "./CartProvider";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products";
import styles from "./product.module.css";

export default function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [colorIndex, setColorIndex] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);

  const color = product.colors[colorIndex];

  function handleAdd() {
    if (!size) {
      setSizeError(true);
      return;
    }
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        size,
        colorName: color.name,
        colorHex: color.hex,
        art: product.art,
        artBg: product.artBg,
      },
      qty,
    );
  }

  return (
    <div className={styles.layout}>
      {/* Gallery ------------------------------------------------ */}
      <div className={styles.gallery}>
        <div className={styles.mainArt}>
          {product.badge && <span className="badge">{product.badge}</span>}
          <div key={color.name} className={styles.artSwap}>
            <GarmentArt
              type={product.art}
              color={color.hex}
              bg={product.artBg}
              label={product.name}
              colorName={color.name}
            />
          </div>
        </div>
        <div className={styles.galleryNote}>
          <span>Colour — {color.name}</span>
          <span>AW26 · Small batch</span>
        </div>
      </div>

      {/* Details ------------------------------------------------ */}
      <div className={styles.info}>
        <p className="eyebrow eyebrow--plain">
          {product.category} — AW26
        </p>
        <h1 className={`display ${styles.title}`}>{product.name}</h1>
        <p className={styles.price}>{formatPrice(product.price)}</p>
        <p className={styles.desc}>{product.description}</p>

        <div className={styles.option}>
          <div className={styles.optionHead}>
            <span className={styles.label}>Colour</span>
            <span className={styles.optionValue}>{color.name}</span>
          </div>
          <div className={styles.swatches}>
            {product.colors.map((option, index) => (
              <button
                key={option.name}
                type="button"
                className={`${styles.swatch} ${index === colorIndex ? styles.swatchActive : ""}`}
                style={{ backgroundColor: option.hex }}
                aria-label={`${option.name}`}
                aria-pressed={index === colorIndex}
                onClick={() => setColorIndex(index)}
              />
            ))}
          </div>
        </div>

        <div className={styles.option}>
          <div className={styles.optionHead}>
            <span className={styles.label}>Size</span>
            <Link href="/about#sizing" className={styles.guideLink}>
              Size guide
            </Link>
          </div>
          <div className={styles.sizes}>
            {product.sizes.map((option) => (
              <button
                key={option}
                type="button"
                className={`${styles.size} ${size === option ? styles.sizeActive : ""}`}
                aria-pressed={size === option}
                onClick={() => {
                  setSize(option);
                  setSizeError(false);
                }}
              >
                {option}
              </button>
            ))}
          </div>
          {sizeError && (
            <p className={styles.error} role="alert">
              Please choose a size to continue.
            </p>
          )}
        </div>

        <div className={styles.buyRow}>
          <QuantityStepper value={qty} onChange={setQty} label={`Quantity for ${product.name}`} />
          <button type="button" className={`btn ${styles.addBtn}`} onClick={handleAdd}>
            Add to bag — {formatPrice(product.price * qty)}
          </button>
        </div>
        <p className={styles.shipNote}>
          Complimentary shipping over $150 · 30-day returns
        </p>

        <div className={styles.accordions}>
          <details open>
            <summary>Details</summary>
            <ul>
              {product.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </details>
          <details>
            <summary>Fabric &amp; care</summary>
            <p>{product.fabric}</p>
          </details>
          <details>
            <summary>Shipping &amp; returns</summary>
            <p>
              Orders leave our studio within 1–2 business days. Standard
              shipping is $8 and complimentary on orders over $150. Unworn
              pieces can be returned within 30 days for a full refund.
            </p>
          </details>
        </div>
      </div>
    </div>
  );
}
