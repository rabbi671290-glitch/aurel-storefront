"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import GarmentArt from "@/components/GarmentArt";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/format";
import { ORDER_STORAGE_KEY, type OrderRecord } from "@/lib/order";
import styles from "./success.module.css";

const noopSubscribe = () => () => {};

function readOrder(orderId: string | null): OrderRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(ORDER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as OrderRecord;
    return parsed && parsed.id === orderId ? parsed : null;
  } catch {
    return null;
  }
}

export default function SuccessClient() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order");
  const { clearCart } = useCart();
  // false during SSR and hydration, true once running on the client.
  const checked = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [order] = useState<OrderRecord | null>(() => readOrder(orderId));

  // The order is placed — make sure the bag is empty.
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  const displayId = order?.id ?? orderId;
  const firstName = order?.name.split(" ")[0];

  return (
    <div className={`container ${styles.wrap}`}>
      <div className={styles.hero}>
        <span className={styles.check} aria-hidden="true">
          <svg width="26" height="20" viewBox="0 0 26 20" fill="none">
            <path
              d="M2 10.5l7.5 7L24 2.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <p className="eyebrow eyebrow--plain">Order confirmed</p>
        <h1 className={`display ${styles.title}`}>
          Thank you{firstName ? `, ${firstName}` : ""}.
        </h1>
        <p className={styles.lead}>
          Your order is confirmed
          {displayId ? (
            <>
              {" "}
              — reference <strong>{displayId}</strong>
            </>
          ) : null}
          . A confirmation would normally be on its way to your inbox. This is a
          concept storefront, so no payment was taken and nothing will be
          shipped.
        </p>
      </div>

      {checked && order && (
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <div>
              <span>Order</span>
              <strong>{order.id}</strong>
            </div>
            <div>
              <span>Ship to</span>
              <strong>{order.name}</strong>
            </div>
            <div>
              <span>Email</span>
              <strong>{order.email}</strong>
            </div>
          </div>

          <ul className={styles.items}>
            {order.items.map((item) => (
              <li key={item.key}>
                <span className={styles.thumb}>
                  <GarmentArt
                    type={item.art}
                    color={item.colorHex}
                    bg={item.artBg}
                    label={item.name}
                    colorName={item.colorName}
                  />
                </span>
                <span className={styles.itemInfo}>
                  <strong>{item.name}</strong>
                  <span>
                    {item.colorName} · Size {item.size} · Qty {item.qty}
                  </span>
                </span>
                <span className={styles.price}>
                  {formatPrice(item.price * item.qty)}
                </span>
              </li>
            ))}
          </ul>

          <div className={styles.footGrid}>
            <div className={styles.address}>
              <span className={styles.label}>Delivery</span>
              <p>
                {order.delivery === "express"
                  ? "Express — 1–2 business days"
                  : "Standard — 3–5 business days"}
              </p>
              <p>
                {order.address}
                <br />
                {order.city}, {order.region} {order.postalCode}
                <br />
                {order.country}
              </p>
            </div>

            <dl className={styles.totals}>
              <div>
                <dt>Subtotal</dt>
                <dd>{formatPrice(order.subtotal)}</dd>
              </div>
              <div>
                <dt>Shipping</dt>
                <dd>
                  {order.shipping === 0 ? "Complimentary" : formatPrice(order.shipping)}
                </dd>
              </div>
              <div className={styles.grand}>
                <dt>Total</dt>
                <dd>{formatPrice(order.total)}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      {checked && !order && (
        <p className={`demo-note ${styles.fallback}`}>
          No recent order was found in this browsing session. Order details are
          only kept for the current tab — the confirmation above is a generic
          demo message.
        </p>
      )}

      <div className={styles.actions}>
        <Link href="/shop" className="btn">
          Continue shopping
        </Link>
        <Link href="/" className="link-arrow">
          Back to home
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
            <path d="M1 6.5h10M7 2l4.5 4.5L7 11" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
