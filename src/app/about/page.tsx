import type { Metadata } from "next";
import Link from "next/link";
import GarmentArt from "@/components/GarmentArt";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "AUREL makes small-batch clothing in natural fibres — fewer things, made better, designed to be kept for years.",
};

const pillars = [
  {
    number: "01",
    title: "Natural fibres",
    body: "Organic cotton, extra-fine merino, European linen and Japanese selvedge denim. We choose fabrics for how they feel after a hundred washes, not a single season.",
  },
  {
    number: "02",
    title: "Small-batch making",
    body: "We produce in limited runs with two family-run ateliers in Portugal and Denmark. We visit every season, know the people by name, and pay fairly for their time.",
  },
  {
    number: "03",
    title: "Repair, then repeat",
    body: "Generous hems, reinforced seams and free repairs for the life of every piece. When something finally wears out, send it back and we will find it a second life.",
  },
];

const sizeRows = [
  ["XS", "34–36", "28–30", "34–36"],
  ["S", "36–38", "30–32", "36–38"],
  ["M", "38–40", "32–34", "38–40"],
  ["L", "40–42", "34–37", "40–42"],
  ["XL", "42–45", "37–40", "42–45"],
];

export default function AboutPage() {
  return (
    <>
      {/* Hero ---------------------------------------------------- */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <p className="eyebrow eyebrow--plain reveal">Our story</p>
          <h1 className={`display ${styles.title} reveal reveal-delay-1`}>
            Fewer things,
            <br />
            <em>made better.</em>
          </h1>
          <p className={`${styles.lead} reveal reveal-delay-2`}>
            AUREL began with a simple frustration: clothes that look good for a
            season, then quietly give up. We wanted the opposite — a small
            wardrobe you can rely on for years.
          </p>
        </div>
      </section>

      {/* Story --------------------------------------------------- */}
      <section className={styles.story}>
        <div className={`container ${styles.storyGrid}`}>
          <div className={styles.storyArt}>
            <div className={styles.storyPanelA}>
              <GarmentArt
                type="tee"
                color="#d9cfbb"
                bg="#d8cdba"
                label="The Everyday Tee"
                colorName="Bone"
              />
            </div>
            <div className={styles.storyPanelB}>
              <GarmentArt
                type="trouser"
                color="#b5a891"
                bg="#d5c9b5"
                label="Relaxed Trouser"
                colorName="Stone"
              />
            </div>
          </div>

          <div className={styles.storyCopy}>
            <p className="eyebrow">Since 2019</p>
            <h2 className="display">Built around a small wardrobe.</h2>
            <p>
              AUREL started in a Copenhagen apartment with nine pieces and a
              rule we still keep: if we wouldn&apos;t wear it every week, we
              don&apos;t make it. No trend cycles, no forty-colour drops — just
              the shapes people actually reach for.
            </p>
            <p>
              Every fabric is chosen for how it ages. Our tees begin soft and
              get softer. Our denim starts rigid and breaks in to fit only you.
              The merino is spun fine enough to wear against skin, and tough
              enough to last through winters of daily wear.
            </p>
            <p>
              Today we work with two family-run ateliers we visit every season,
              and we make in small runs — a few hundred pieces at a time. It
              costs a little more and takes a little longer. We think that
              shows.
            </p>
          </div>
        </div>
      </section>

      {/* Pillars ------------------------------------------------- */}
      <section className={styles.pillars}>
        <div className={`container ${styles.pillarsGrid}`}>
          {pillars.map((pillar) => (
            <article key={pillar.number}>
              <span>{pillar.number}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Quote --------------------------------------------------- */}
      <section className={styles.quote}>
        <div className="container">
          <figure>
            <blockquote className="display">
              “We don&apos;t want to sell you more. We&apos;d rather you
              <em> need less.</em>”
            </blockquote>
            <figcaption>Aurel studio principle</figcaption>
          </figure>
        </div>
      </section>

      {/* Care & shipping ----------------------------------------- */}
      <section id="care" className={styles.info}>
        <div className={`container ${styles.infoGrid}`}>
          <div className={styles.infoIntro}>
            <p className="eyebrow">Help &amp; care</p>
            <h2 className="display">Good to know.</h2>
            <p>
              Everything you need to know about getting your pieces, keeping
              them well, and sending them back if they aren&apos;t right.
            </p>
          </div>

          <div className={styles.infoBlocks}>
            <div className={styles.infoBlock}>
              <h3>Shipping</h3>
              <p>
                Orders leave our studio within 1–2 business days. Standard
                delivery takes 3–5 days and is $8 — complimentary on orders over
                $150. Express delivery takes 1–2 days and is $18. Every parcel
                is tracked.
              </p>
            </div>
            <div className={styles.infoBlock}>
              <h3>Returns</h3>
              <p>
                Unworn pieces with tags attached can be returned within 30 days
                for a full refund. Repairs on worn pieces are free, always —
                just get in touch and we&apos;ll arrange it.
              </p>
            </div>
            <div className={styles.infoBlock}>
              <h3>Fabric &amp; care</h3>
              <p>
                Wash less, wash cold, and line dry. Natural fibres release
                creases with a little steam, freshen up overnight, and last
                longest when they aren&apos;t over-washed. Care instructions
                are on every product page.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Size guide ---------------------------------------------- */}
      <section id="sizing" className={styles.sizing}>
        <div className={`container ${styles.sizingGrid}`}>
          <div>
            <p className="eyebrow">Size guide</p>
            <h2 className="display">Find your fit.</h2>
            <p>
              Most of our pieces are cut relaxed. Use the body measurements
              below as a guide — if you&apos;re between sizes, take the smaller
              size for a neat fit in knitwear, or the larger in outerwear to
              layer.
            </p>
          </div>

          <div className={styles.tableWrap}>
            <table>
              <caption className="sr-only">
                Body measurements in inches for sizes XS to XL
              </caption>
              <thead>
                <tr>
                  <th scope="col">Size</th>
                  <th scope="col">Chest</th>
                  <th scope="col">Waist</th>
                  <th scope="col">Hip</th>
                </tr>
              </thead>
              <tbody>
                {sizeRows.map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td>{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={styles.tableNote}>
              Body measurements in inches, not garment. Need a hand? Email{" "}
              <a href="mailto:hello@aurel.studio">hello@aurel.studio</a> and we
              usually reply the same day.
            </p>
          </div>
        </div>
      </section>

      {/* CTA ----------------------------------------------------- */}
      <section className={styles.cta}>
        <div className={`container ${styles.ctaInner}`}>
          <h2 className="display">Ready when you are.</h2>
          <Link href="/shop" className="btn btn--light">
            Shop the collection
          </Link>
        </div>
      </section>
    </>
  );
}
