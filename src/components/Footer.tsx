import Link from "next/link";
import styles from "./footer.module.css";

const shopLinks = [
  { href: "/shop", label: "All pieces" },
  { href: "/shop?category=Tops", label: "Tops" },
  { href: "/shop?category=Bottoms", label: "Bottoms" },
  { href: "/shop?category=Outerwear", label: "Outerwear" },
  { href: "/shop?category=Accessories", label: "Accessories" },
];

const companyLinks = [
  { href: "/about", label: "Our story" },
  { href: "/#lookbook", label: "Lookbook" },
  { href: "mailto:hello@aurel.studio", label: "Contact" },
];

const helpLinks = [
  { href: "/about#care", label: "Shipping & returns" },
  { href: "/about#care", label: "Fabric & care" },
  { href: "/about#sizing", label: "Size guide" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo} aria-label="Aurel — home">
              AUREL
            </Link>
            <p>
              Considered clothing in natural fibres, made in small batches and
              designed to be kept for years — not seasons.
            </p>
            <a className={styles.email} href="mailto:hello@aurel.studio">
              hello@aurel.studio
            </a>
          </div>

          <div className={styles.col}>
            <h2>Shop</h2>
            <ul>
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h2>Company</h2>
            <ul>
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h2>Help</h2>
            <ul>
              {helpLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <svg
          className={styles.giant}
          viewBox="0 0 1000 210"
          aria-hidden="true"
          focusable="false"
        >
          <text x="500" y="180" textAnchor="middle">
            AUREL
          </text>
        </svg>

        <div className={styles.bottom}>
          <span>© 2026 Aurel Studio. Concept storefront.</span>
          <span>Demo only — no real orders or payments are processed.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
