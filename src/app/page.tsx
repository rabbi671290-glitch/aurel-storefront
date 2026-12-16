import Link from "next/link";
import GarmentArt from "@/components/GarmentArt";
import ProductCard from "@/components/ProductCard";
import Newsletter from "@/components/Newsletter";
import { getFeaturedProducts, products } from "@/lib/products";
import styles from "./home.module.css";

function Arrow() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
      <path d="M1 6.5h10M7 2l4.5 4.5L7 11" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

const marqueeItems = [
  "Small-batch production",
  "Natural fibres",
  "Designed in Copenhagen",
  "Made in Portugal",
  "Free shipping over $150",
];

const categoryTiles = [
  {
    label: "Tops",
    href: "/shop?category=Tops",
    art: "knit" as const,
    color: "#d6c8ae",
    colorName: "Oat",
    bg: "#d8cdba",
  },
  {
    label: "Bottoms",
    href: "/shop?category=Bottoms",
    art: "trouser" as const,
    color: "#b5a891",
    colorName: "Stone",
    bg: "#d5c9b5",
  },
  {
    label: "Outerwear",
    href: "/shop?category=Outerwear",
    art: "jacket" as const,
    color: "#656b4c",
    colorName: "Olive",
    bg: "#d9c6b7",
  },
  {
    label: "Accessories",
    href: "/shop?category=Accessories",
    art: "tote" as const,
    color: "#cfc0a0",
    colorName: "Natural",
    bg: "#dcd1bd",
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts(4);

  return (
    <>
      {/* Hero ---------------------------------------------------- */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <p className="eyebrow eyebrow--plain reveal">Autumn / Winter 2026 — Collection 04</p>
          <h1 className={`display ${styles.heroTitle} reveal reveal-delay-1`}>
            Clothes for
            <br />
            the <em>quiet</em> hours.
          </h1>
          <p className={`${styles.heroLead} reveal reveal-delay-2`}>
            Quietly made clothing in natural fibres — designed to be worn often,
            kept for years, and loved a little more with every wash.
          </p>
          <div className={`${styles.heroActions} reveal reveal-delay-3`}>
            <Link href="/shop" className="btn">
              Shop the collection
            </Link>
            <Link href="/about" className="link-arrow">
              Our story <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* Collection triptych ------------------------------------- */}
      <section className={styles.band} aria-label="Collection preview">
        <Link href="/shop?category=Outerwear" className={`${styles.bandPanel} reveal`}>
          <div className={styles.bandArt}>
            <GarmentArt
              type="jacket"
              color="#656b4c"
              bg="#d9c6b7"
              label="Field Jacket"
              colorName="Olive"
            />
          </div>
          <div className={styles.bandCaption}>
            <span>01 — Outerwear</span>
            <span>Field Jacket</span>
          </div>
        </Link>

        <Link
          href="/shop?category=Tops"
          className={`${styles.bandPanel} ${styles.bandPanelWide} reveal reveal-delay-1`}
        >
          <div className={styles.bandArt}>
            <GarmentArt
              type="knit"
              color="#d6c8ae"
              bg="#cfc5b1"
              label="Merino Knit"
              colorName="Oat"
            />
          </div>
          <div className={styles.bandCaption}>
            <span>02 — Knitwear</span>
            <span>Merino Knit</span>
          </div>
        </Link>

        <Link
          href="/shop?category=Bottoms"
          className={`${styles.bandPanel} reveal reveal-delay-2`}
        >
          <div className={styles.bandArt}>
            <GarmentArt
              type="denim"
              color="#7f93a6"
              bg="#ccd2d5"
              label="Wide-Leg Denim"
              colorName="Washed Blue"
            />
          </div>
          <div className={styles.bandCaption}>
            <span>03 — Denim</span>
            <span>Wide-Leg Denim</span>
          </div>
        </Link>
      </section>

      {/* Marquee ------------------------------------------------- */}
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[0, 1].map((group) => (
            <div className={styles.marqueeGroup} key={group}>
              {marqueeItems.map((item) => (
                <span key={`${group}-${item}`}>
                  {item}
                  <i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Featured ------------------------------------------------ */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">The collection</p>
              <h2>Pieces we reach for daily.</h2>
            </div>
            <Link href="/shop" className="link-arrow">
              View all pieces <Arrow />
            </Link>
          </div>
          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Lookbook ------------------------------------------------ */}
      <section id="lookbook" className={styles.lookbook}>
        <div className={`container ${styles.lookbookGrid}`}>
          <div className={styles.lookArt}>
            <div className={styles.lookFrame}>
              <div className={styles.lookLarge}>
                <GarmentArt
                  type="knit"
                  color="#3d3d3a"
                  bg="#cfc5b1"
                  label="Merino Knit"
                  colorName="Charcoal"
                />
              </div>
              <div className={styles.lookSmall}>
                <GarmentArt
                  type="denim"
                  color="#7f93a6"
                  bg="#ccd2d5"
                  label="Wide-Leg Denim"
                  colorName="Washed Blue"
                />
              </div>
            </div>
            <p className={styles.lookNote}>
              Look 04 — Merino Knit in Charcoal, Wide-Leg Denim in Washed Blue
            </p>
          </div>

          <div className={styles.lookCopy}>
            <p className="eyebrow">Lookbook — AW26</p>
            <h2 className={`display ${styles.lookTitle}`}>
              A wardrobe that works <em>quietly.</em>
            </h2>
            <p>
              We design fewer things, and think about them for longer. Every
              piece is cut to sit beside the last — layers that work together,
              colours that don&apos;t shout, and fabrics that soften rather than
              wear out.
            </p>
            <ol className={styles.principles}>
              <li>
                <span>01</span>
                <div>
                  <h3>Natural fibres, always</h3>
                  <p>
                    Organic cotton, merino, linen and selvedge denim — chosen
                    for how they feel after a hundred washes.
                  </p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>Small batches, fair makers</h3>
                  <p>
                    Produced in limited runs with two family-run ateliers we
                    visit every season.
                  </p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>Cut to be kept</h3>
                  <p>
                    Generous hems, reinforced seams and a repair service for the
                    life of the garment.
                  </p>
                </div>
              </li>
            </ol>
            <Link href="/shop" className="link-arrow">
              Explore the collection <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories ---------------------------------------------- */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Shop by category</p>
              <h2>Find your uniform.</h2>
            </div>
          </div>
          <div className={styles.cats}>
            {categoryTiles.map((tile) => {
              const count = products.filter((p) => p.category === tile.label).length;
              return (
                <Link href={tile.href} key={tile.label} className={styles.cat}>
                  <div className={styles.catArt}>
                    <GarmentArt
                      type={tile.art}
                      color={tile.color}
                      colorName={tile.colorName}
                      bg={tile.bg}
                      label={tile.label}
                    />
                  </div>
                  <div className={styles.catMeta}>
                    <h3>{tile.label}</h3>
                    <span>
                      {count} {count === 1 ? "piece" : "pieces"}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values -------------------------------------------------- */}
      <section className={styles.values}>
        <div className={`container ${styles.valuesGrid}`}>
          <div>
            <span>01</span>
            <h3>Natural fibres</h3>
            <p>
              Organic cotton, merino wool, linen and selvedge denim. Nothing
              synthetic, nothing fussy.
            </p>
          </div>
          <div>
            <span>02</span>
            <h3>Small batches</h3>
            <p>
              Made in limited runs with two family-run ateliers in Portugal and
              Denmark, paid fairly and visited often.
            </p>
          </div>
          <div>
            <span>03</span>
            <h3>Made to last</h3>
            <p>
              Reinforced seams, generous hems and free repairs for the life of
              every garment we make.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter ---------------------------------------------- */}
      <section className={styles.newsletter}>
        <div className={`container ${styles.newsletterGrid}`}>
          <div>
            <p className={`eyebrow ${styles.newsEyebrow}`}>Letters, occasionally</p>
            <h2 className={`display ${styles.newsTitle}`}>
              New pieces,
              <br />
              <em>first looks.</em>
            </h2>
          </div>
          <div className={styles.newsCopy}>
            <p>
              One short note a month: new arrivals, restocks, and thoughts on
              making clothes that last. No noise, ever.
            </p>
            <Newsletter dark />
            <span className={styles.newsFine}>
              Unsubscribe anytime. We never share your address.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
