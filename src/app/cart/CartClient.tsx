"use client";

import Link from "next/link";
import GarmentArt from "@/components/GarmentArt";
import QuantityStepper from "@/components/QuantityStepper";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/products";
import styles from "./cart.module.css";

export default function CartClient() {
  const {
    items,
    count,
    subtotal,
    shipping,
    freeShippingGap,
    setQty,
    removeItem,
  } = useCart();

  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className={`container ${styles.wrap}`}>
      <header className={styles.head}>
        <p className="eyebrow">Your selection</p>
        <h1 className={`display ${styles.title}`}>
          Shopping bag <span>({count})</span>
        </h1>
      </header>

      {items.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon} aria-hidden="true">
            <svg width="30" height="32" viewBox="0 0 19 21" fill="none">
              <path
                d="M4 6.5h11l1 12H3l1-12Z"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinejoin="round"
              />
              <path
                d="M6.4 8.5V5.4a3.1 3.1 0 0 1 6.2 0v3.1"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <h2 className="display">Your bag is empty.</h2>
          <p>
            Nothing here yet. Explore the collection and find something
            you&apos;ll reach for every day.
          </p>
          <Link href="/shop" className="btn">
            Explore the collection
          </Link>
        </div>
      ) : (
        <>
          <div className={styles.meter}>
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
              className={styles.meterTrack}
              role="progressbar"
              aria-label="Progress toward free shipping"
              aria-valuemin={0}
              aria-valuemax={FREE_SHIPPING_THRESHOLD}
              aria-valuenow={Math.min(subtotal, FREE_SHIPPING_THRESHOLD)}
            >
              <span style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className={styles.layout}>
            <ul className={styles.list}>
              {items.map((item) => (
                <li key={item.key} className={styles.row}>
                  <Link
                    href={`/product/${item.slug}`}
                    className={styles.thumb}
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

                  <div className={styles.info}>
                    <div className={styles.top}>
                      <div>
                        <h2>
                          <Link href={`/product/${item.slug}`}>{item.name}</Link>
                        </h2>
                        <p className={styles.meta}>
                          {item.colorName} · Size {item.size}
                        </p>
                      </div>
                      <span className={styles.linePrice}>
                        {formatPrice(item.price * item.qty)}
                      </span>
                    </div>

                    <div className={styles.controls}>
                      <QuantityStepper
                        value={item.qty}
                        min={1}
                        onChange={(next) => setQty(item.key, next)}
                        label={`Quantity for ${item.name}`}
                      />
                      <span className={styles.unit}>
                        {formatPrice(item.price)} each
                      </span>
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

            <aside className={styles.summary} aria-label="Order summary">
              <h2>Order summary</h2>
              <dl>
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                <div>
                  <dt>Shipping</dt>
                  <dd>{shipping === 0 ? "Complimentary" : formatPrice(shipping)}</dd>
                </div>
                <div className={styles.total}>
                  <dt>Estimated total</dt>
                  <dd>{formatPrice(subtotal + shipping)}</dd>
                </div>
              </dl>
              <p className={styles.taxNote}>
                Taxes, if any, are calculated at checkout.
              </p>
              <Link href="/checkout" className="btn btn--wide">
                Proceed to checkout
              </Link>
              <div className={styles.continue}>
                <Link href="/shop" className="link-arrow">
                  Continue shopping
                </Link>
              </div>
              <p className="demo-note">
                Concept storefront — checkout is a demo. No payment is taken and
                no order is shipped.
              </p>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
