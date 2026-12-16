import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductDetail from "@/components/ProductDetail";
import { getProduct, getRelatedProducts, products } from "@/lib/products";
import styles from "@/components/product.module.css";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

// Product pages read route params directly so unknown slugs can return a real
// 404. Opt out of instant-navigation validation for this blocking route.
export const instant = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Piece not found" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  return (
    <>
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/shop">Shop</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/shop?category=${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className={styles.crumbCurrent} aria-current="page">
            {product.name}
          </span>
        </nav>

        <ProductDetail product={product} />
      </div>

      <section className={styles.related} aria-labelledby="related-title">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">You may also like</p>
              <h2 id="related-title">Worn together.</h2>
            </div>
            <Link href="/shop" className="link-arrow">
              View all pieces
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                <path d="M1 6.5h10M7 2l4.5 4.5L7 11" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </Link>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
