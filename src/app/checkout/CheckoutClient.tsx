"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import GarmentArt from "@/components/GarmentArt";
import { useCart } from "@/components/CartProvider";
import { formatPrice, orderNumber } from "@/lib/format";
import {
  EXPRESS_SHIPPING,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING,
} from "@/lib/products";
import { ORDER_STORAGE_KEY, type DeliveryMethod, type OrderRecord } from "@/lib/order";
import styles from "./checkout.module.css";

const initialForm = {
  email: "",
  firstName: "",
  lastName: "",
  address: "",
  apt: "",
  city: "",
  region: "",
  postal: "",
  country: "United States",
  phone: "",
};

type FormState = typeof initialForm;

export default function CheckoutClient() {
  const router = useRouter();
  const { items, count, subtotal, clearCart } = useCart();
  const [form, setForm] = useState<FormState>(initialForm);
  const [delivery, setDelivery] = useState<DeliveryMethod>("standard");
  const [placing, setPlacing] = useState(false);

  const standardCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  const shippingCost = delivery === "express" ? EXPRESS_SHIPPING : standardCost;
  const total = subtotal + shippingCost;

  function update(field: keyof FormState) {
    return (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (items.length === 0) return;

    const order: OrderRecord = {
      id: orderNumber(),
      createdAt: new Date().toISOString(),
      email: form.email.trim(),
      name: `${form.firstName.trim()} ${form.lastName.trim()}`.trim(),
      address: [form.address.trim(), form.apt.trim()].filter(Boolean).join(", "),
      city: form.city.trim(),
      region: form.region.trim(),
      postalCode: form.postal.trim(),
      country: form.country,
      delivery,
      items,
      subtotal,
      shipping: shippingCost,
      total,
    };

    try {
      window.sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
    } catch {
      // Confirmation page falls back to a generic message if storage is blocked.
    }

    setPlacing(true);
    clearCart();
    router.push(`/checkout/success?order=${encodeURIComponent(order.id)}`);
  }

  if (items.length === 0) {
    return (
      <div className={`container ${styles.emptyWrap}`}>
        <span className={styles.emptyMark} aria-hidden="true">
          {placing ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" opacity="0.25" />
              <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="24" height="26" viewBox="0 0 19 21" fill="none">
              <path d="M4 6.5h11l1 12H3l1-12Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
              <path d="M6.4 8.5V5.4a3.1 3.1 0 0 1 6.2 0v3.1" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
            </svg>
          )}
        </span>
        <h1 className="display">{placing ? "Finishing your order…" : "Nothing to check out."}</h1>
        {!placing && (
          <>
            <p>
              Your bag is empty. Add a piece or two and come back when
              you&apos;re ready.
            </p>
            <Link href="/shop" className="btn">
              Explore the collection
            </Link>
          </>
        )}
      </div>
    );
  }

  return (
    <div className={`container ${styles.wrap}`}>
      <div className={styles.top}>
        <Link href="/cart" className={styles.back}>
          <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
            <path d="M13 5H1m4-4L1 5l4 4" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          Back to bag
        </Link>
        <p className="eyebrow">Secure demo checkout</p>
        <h1 className={`display ${styles.title}`}>Checkout</h1>
      </div>

      <div className={styles.layout}>
        <form className={styles.form} onSubmit={handleSubmit} noValidate={false}>
          {/* 01 Contact */}
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <span>01</span>
              <h2>Contact</h2>
            </div>
            <label className="field">
              <span>Email address</span>
              <input
                className="input"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                value={form.email}
                onChange={update("email")}
              />
            </label>
          </section>

          {/* 02 Shipping */}
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <span>02</span>
              <h2>Shipping address</h2>
            </div>
            <div className={styles.grid}>
              <label className="field">
                <span>First name</span>
                <input
                  className="input"
                  name="firstName"
                  autoComplete="given-name"
                  required
                  value={form.firstName}
                  onChange={update("firstName")}
                />
              </label>
              <label className="field">
                <span>Last name</span>
                <input
                  className="input"
                  name="lastName"
                  autoComplete="family-name"
                  required
                  value={form.lastName}
                  onChange={update("lastName")}
                />
              </label>
              <label className={`field ${styles.span2}`}>
                <span>Street address</span>
                <input
                  className="input"
                  name="address"
                  autoComplete="address-line1"
                  placeholder="Street and number"
                  required
                  value={form.address}
                  onChange={update("address")}
                />
              </label>
              <label className={`field ${styles.span2}`}>
                <span>Apartment, suite (optional)</span>
                <input
                  className="input"
                  name="apt"
                  autoComplete="address-line2"
                  value={form.apt}
                  onChange={update("apt")}
                />
              </label>
              <label className="field">
                <span>City</span>
                <input
                  className="input"
                  name="city"
                  autoComplete="address-level2"
                  required
                  value={form.city}
                  onChange={update("city")}
                />
              </label>
              <label className="field">
                <span>State / Region</span>
                <input
                  className="input"
                  name="region"
                  autoComplete="address-level1"
                  required
                  value={form.region}
                  onChange={update("region")}
                />
              </label>
              <label className="field">
                <span>Postal code</span>
                <input
                  className="input"
                  name="postal"
                  autoComplete="postal-code"
                  required
                  value={form.postal}
                  onChange={update("postal")}
                />
              </label>
              <label className="field">
                <span>Country</span>
                <select
                  className="input"
                  name="country"
                  autoComplete="country-name"
                  value={form.country}
                  onChange={update("country")}
                >
                  {[
                    "United States",
                    "United Kingdom",
                    "Canada",
                    "Denmark",
                    "Germany",
                    "France",
                    "Australia",
                    "Japan",
                  ].map((country) => (
                    <option key={country}>{country}</option>
                  ))}
                </select>
              </label>
              <label className={`field ${styles.span2}`}>
                <span>Phone (optional)</span>
                <input
                  className="input"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="For delivery updates only"
                  value={form.phone}
                  onChange={update("phone")}
                />
              </label>
            </div>
          </section>

          {/* 03 Delivery */}
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <span>03</span>
              <h2>Delivery method</h2>
            </div>
            <div className={styles.radios}>
              <label
                className={`${styles.radioCard} ${delivery === "standard" ? styles.radioActive : ""}`}
              >
                <input
                  type="radio"
                  name="delivery"
                  value="standard"
                  checked={delivery === "standard"}
                  onChange={() => setDelivery("standard")}
                />
                <span className={styles.radioBody}>
                  <span className={styles.radioTitle}>Standard</span>
                  <span className={styles.radioMeta}>3–5 business days · tracked</span>
                </span>
                <span className={styles.radioPrice}>
                  {standardCost === 0 ? "Complimentary" : formatPrice(standardCost)}
                </span>
              </label>

              <label
                className={`${styles.radioCard} ${delivery === "express" ? styles.radioActive : ""}`}
              >
                <input
                  type="radio"
                  name="delivery"
                  value="express"
                  checked={delivery === "express"}
                  onChange={() => setDelivery("express")}
                />
                <span className={styles.radioBody}>
                  <span className={styles.radioTitle}>Express</span>
                  <span className={styles.radioMeta}>1–2 business days · tracked</span>
                </span>
                <span className={styles.radioPrice}>{formatPrice(EXPRESS_SHIPPING)}</span>
              </label>
            </div>
          </section>

          {/* 04 Payment */}
          <section className={`${styles.section} ${styles.sectionLast}`}>
            <div className={styles.sectionHead}>
              <span>04</span>
              <h2>Payment</h2>
            </div>
            <p className="demo-note">
              Demo checkout — no payment is processed. The card fields below are
              pre-filled with test data and nothing is sent anywhere.
            </p>
            <div className={`${styles.grid} ${styles.paymentGrid}`}>
              <label className={`field ${styles.span2}`}>
                <span>Card number</span>
                <input
                  className="input"
                  name="cardNumber"
                  inputMode="numeric"
                  autoComplete="off"
                  required
                  defaultValue="4242 4242 4242 4242"
                />
              </label>
              <label className="field">
                <span>Expiry</span>
                <input
                  className="input"
                  name="cardExpiry"
                  inputMode="numeric"
                  autoComplete="off"
                  required
                  defaultValue="12 / 30"
                />
              </label>
              <label className="field">
                <span>CVC</span>
                <input
                  className="input"
                  name="cardCvc"
                  inputMode="numeric"
                  autoComplete="off"
                  required
                  defaultValue="123"
                />
              </label>
            </div>

            <button type="submit" className={`btn btn--wide ${styles.placeBtn}`}>
              Place order · {formatPrice(total)}
            </button>
            <p className={styles.secure}>
              <svg width="11" height="13" viewBox="0 0 11 13" fill="none" aria-hidden="true">
                <rect x="1" y="5.5" width="9" height="6.5" rx="1" stroke="currentColor" strokeWidth="1" />
                <path d="M3 5.5V4a2.5 2.5 0 0 1 5 0v1.5" stroke="currentColor" strokeWidth="1" />
              </svg>
              Concept storefront · no real orders are placed
            </p>
          </section>
        </form>

        {/* Summary */}
        <aside className={styles.aside} aria-label="Order summary">
          <div className={styles.asideHead}>
            <h2>Your order</h2>
            <span>
              {count} {count === 1 ? "item" : "items"}
            </span>
          </div>

          <ul className={styles.asideItems}>
            {items.map((item) => (
              <li key={item.key}>
                <span className={styles.asideThumb}>
                  <GarmentArt
                    type={item.art}
                    color={item.colorHex}
                    bg={item.artBg}
                    label={item.name}
                    colorName={item.colorName}
                  />
                  <i aria-hidden="true">{item.qty}</i>
                </span>
                <span className={styles.asideInfo}>
                  <span className={styles.asideName}>{item.name}</span>
                  <span className={styles.asideMeta}>
                    {item.colorName} · {item.size}
                  </span>
                </span>
                <span className={styles.asidePrice}>
                  {formatPrice(item.price * item.qty)}
                </span>
              </li>
            ))}
          </ul>

          <dl className={styles.totals}>
            <div>
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div>
              <dt>Shipping</dt>
              <dd>{shippingCost === 0 ? "Complimentary" : formatPrice(shippingCost)}</dd>
            </div>
            <div className={styles.grand}>
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>

          <p className={styles.asideNote}>
            A confirmation would normally be sent by email. This is a demo, so
            nothing is charged or shipped.
          </p>
        </aside>
      </div>
    </div>
  );
}
