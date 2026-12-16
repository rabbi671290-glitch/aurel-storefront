"use client";

import Link from "next/link";
import GarmentArt from "./GarmentArt";
import QuantityStepper from "./QuantityStepper";
import { useCart } from "./CartProvider";
import { formatPrice } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/products";
import styles from "./cart-drawer.module.css";

export default function CartDrawer() {
  const {
    items,
    count,
    subtotal,
    freeShippingGap,
    isOpen,
    closeCart,
    setQty,
    removeItem,
  } = useCart();

  if (!isOpen) return null;

  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className={styles.root} role="dialog" aria-modal="true" aria-label="Shopping bag">
      <button
        type="button"
        className={styles.overlay}
        aria-label="Close cart"
        tabIndex={-1}
        onClick={closeCart}
      />

      <aside className={styles.panel}>
        <header className={styles.head}>
          <h2>
            Your bag <span>({count})</span>
          </h2>
          <button
            type="button"
            className={styles.close}
            aria-label="Close cart"
            onClick={closeCart}
            autoFocus
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M1 1l14 14M15 1L1 15" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
        </header>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon} aria-hidden="true">
              <svg width="26" height="28" viewBox="0 0 19 21" fill="none">
                <path
                  d="M4 6.5h11l1 12H3l1-12Z"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.4 8.5V5.4a3.1 3.1 0 0 1 6.2 0v3.1"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <h3>Your bag is empty.</h3>
            <p>Considered pieces, waiting to be worn for years.</p>
            <Link href="/shop" className="btn" onClick={closeCart}>
              Explore the collection
            </Link>
          </div>
        ) : (
          <>
            <div className={styles.shipping}>
              <p>
                {freeShippingGap > 0 ? (
                  <>
                    You&apos;re <strong>{formatPrice(freeShippingGap)}</strong> away from
                    complimentary shipping.
                  </>
                ) : (
                  <>Your order ships free — nicely done.</>
                )}
              </p>
              <div
                className={styles.progress}
                role="progressbar"
                aria-label="Progress toward free shipping"
                aria-valuemin={0}
                aria-valuemax={FREE_SHIPPING_THRESHOLD}
                aria-valuenow={Math.min(subtotal, FREE_SHIPPING_THRESHOLD)}
              >
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className={styles.items}>
              {items.map((item) => (
                <li key={item.key} className={styles.item}>
                  <Link
                    href={`/product/${item.slug}`}
                    className={styles.thumb}
                    onClick={closeCart}
                    aria-label={`View ${item.name}`}
                  >
                    <GarmentArt
                      type={item.art}
                      color={item.colorHex}
                      bg={item.artBg}
                      label={item.name}
                      colorName={item.colorName}
                    />
                  </Link>

                  <div className={styles.itemInfo}>
                    <div className={styles.itemTop}>
                      <Link href={`/product/${item.slug}`} onClick={closeCart}>
                        {item.name}
                      </Link>
                      <span>{formatPrice(item.price * item.qty)}</span>
                    </div>
                    <p className={styles.itemMeta}>
                      {item.colorName} · Size {item.size}
                    </p>
                    <div className={styles.itemControls}>
                      <QuantityStepper
                        small
                        value={item.qty}
                        min={1}
                        onChange={(next) => setQty(item.key, next)}
                        label={`Quantity for ${item.name}`}
                      />
                      <button
                        type="button"
                        className={styles.remove}
                        onClick={() => removeItem(item.key)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className={styles.foot}>
              <div className={styles.subtotal}>
                <span>Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className={styles.note}>
                Shipping and any taxes are calculated at checkout.
              </p>
              <div className={styles.actions}>
                <Link href="/checkout" className="btn btn--wide" onClick={closeCart}>
                  Checkout · {formatPrice(subtotal)}
                </Link>
                <Link href="/cart" className="btn btn--ghost btn--wide" onClick={closeCart}>
                  View bag
                </Link>
              </div>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
