"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";
import styles from "./header.module.css";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/#lookbook", label: "Lookbook" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPathname, setMenuPathname] = useState(pathname);

  // Close the mobile menu when the route changes (state adjustment during render).
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    if (menuOpen) setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;
    document.body.classList.add("no-scroll");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/shop" ? pathname === "/shop" || pathname.startsWith("/product") : pathname === href;

  return (
    <>
      <aside className={styles.announcement} aria-label="Store announcement">
        <span>Complimentary shipping on orders over $150</span>
        <span className={styles.announcementDot} aria-hidden="true" />
        <span className={styles.announcementExtra}>Small-batch, natural fibres, made to last</span>
      </aside>

      <header className={styles.bar}>
        <div className={styles.inner}>
          <button
            type="button"
            className={styles.menuBtn}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M2 6h18M2 16h18" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>

          <Link href="/" className={styles.logo} aria-label="Aurel — home">
            AUREL
          </Link>

          <nav className={styles.nav} aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${isActive(item.href) ? styles.navLinkActive : ""}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cartBtn}
              onClick={openCart}
            >
              <svg width="19" height="21" viewBox="0 0 19 21" fill="none" aria-hidden="true">
                <path
                  d="M4 6.5h11l1 12H3l1-12Z"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.4 8.5V5.4a3.1 3.1 0 0 1 6.2 0v3.1"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>
              <span className={styles.cartLabel}>Cart</span>
              <span className={styles.count}>
                {count > 99 ? "99+" : count}
                <span className="sr-only"> {count === 1 ? "item" : "items"}</span>
              </span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className={styles.mobileMenu} role="dialog" aria-modal="true" aria-label="Menu">
          <div className={styles.mobileTop}>
            <span className={styles.logo}>AUREL</span>
            <button
              type="button"
              className={styles.closeBtn}
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M1 1l14 14M15 1L1 15" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
          </div>

          <nav className={styles.mobileNav} aria-label="Mobile">
            {[{ href: "/shop", label: "Shop" }, { href: "/#lookbook", label: "Lookbook" }, { href: "/about", label: "About" }].map(
              (item, index) => (
                <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                  <span className={styles.mobileIndex}>0{index + 1}</span>
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className={styles.mobileFoot}>
            <Link href="/shop" className="btn btn--wide" onClick={() => setMenuOpen(false)}>
              Shop the collection
            </Link>
            <p>
              Questions? <a href="mailto:hello@aurel.studio">hello@aurel.studio</a>
            </p>
            <p className={styles.mobileNote}>Concept storefront — demo only</p>
          </div>
        </div>
      )}
    </>
  );
}
