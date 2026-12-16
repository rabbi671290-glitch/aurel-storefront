"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";
import { categories, products, type Category } from "@/lib/products";
import styles from "./shop.module.css";

type Filter = Category | "All";
type Sort = "featured" | "price-asc" | "price-desc" | "name";

const filters: Filter[] = ["All", ...categories];

const sortLabels: Record<Sort, string> = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  name: "Alphabetical",
};

function asCategory(value: string | null): Filter {
  return categories.includes(value as Category) ? (value as Category) : "All";
}

export default function ShopClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const urlFilter = asCategory(categoryParam);
  const [filter, setFilter] = useState<Filter>(urlFilter);
  const [syncedParam, setSyncedParam] = useState<Filter>(urlFilter);
  const [sort, setSort] = useState<Sort>("featured");

  // Keep the filter in step with the URL (footer links, back/forward).
  if (syncedParam !== urlFilter) {
    setSyncedParam(urlFilter);
    setFilter(urlFilter);
  }

  function chooseFilter(next: Filter) {
    setFilter(next);
    const url = next === "All" ? "/shop" : `/shop?category=${encodeURIComponent(next)}`;
    router.replace(url, { scroll: false });
  }

  const visible = useMemo(() => {
    const filtered =
      filter === "All" ? products : products.filter((item) => item.category === filter);
    const sorted = [...filtered];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        sorted.sort(
          (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
        );
    }
    return sorted;
  }, [filter, sort]);

  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <p className="eyebrow">The collection — AW26</p>
            <h1 className={`display ${styles.title}`}>
              Every day, <em>considered.</em>
            </h1>
          </div>
          <p className={styles.lead}>
            Nine pieces, cut to work together. Natural fibres, small-batch
            production, and shapes that stay right long after the season ends.
          </p>
        </div>
      </section>

      <div className="container">
        <div className={styles.toolbar}>
          <div className={styles.chips} role="group" aria-label="Filter by category">
            {filters.map((item) => {
              const count =
                item === "All"
                  ? products.length
                  : products.filter((product) => product.category === item).length;
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  className={`${styles.chip} ${active ? styles.chipActive : ""}`}
                  aria-pressed={active}
                  onClick={() => chooseFilter(item)}
                >
                  {item}
                  <span className={styles.chipCount}>{count}</span>
                </button>
              );
            })}
          </div>

          <label className={styles.sort}>
            <span>Sort</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as Sort)}
            >
              {(Object.keys(sortLabels) as Sort[]).map((key) => (
                <option key={key} value={key}>
                  {sortLabels[key]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? "piece" : "pieces"}
          {filter === "All" ? "" : ` in ${filter}`}
        </p>

        <div className={styles.gridWrap}>
          <h2 className="sr-only">Pieces</h2>
          <div className="product-grid">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
