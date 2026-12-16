# AUREL — concept storefront

A complete, modern-minimal clothing storefront built with **Next.js 16 (App Router)**, **React 19** and **TypeScript**.

> **AUREL is a placeholder brand** ("Considered essentials") created for this concept store. The shop is a **demo only** — no orders are placed, no payments are processed, and nothing is sent anywhere. Cart and order data stay in the browser.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build (all pages prerendered)
npm run start    # serve the production build
npm run lint     # eslint (next/core-web-vitals + TypeScript rules)
```

No environment variables, database or external services are required. Fonts (Inter + Instrument Serif) are fetched at build time through `next/font`.

## What's included

| Route | Description |
| --- | --- |
| `/` | Home — hero, collection triptych, marquee, featured pieces, lookbook (`#lookbook`), category tiles, values, newsletter signup |
| `/shop` | Full catalogue with category filter chips (URL-synced `?category=`), sort control and product grid |
| `/product/[slug]` | Product detail — colour swatches, size selector with validation, quantity stepper, add to bag, accordions, related pieces |
| `/cart` | Line items with quantity controls, free-shipping progress, order summary, empty state |
| `/checkout` | Demo checkout — contact, shipping address, delivery method, pre-filled test card, live order summary |
| `/checkout/success` | Order confirmation built from the last placed demo order; graceful fallback if opened directly |
| `/about` | Story, values, help sections (`#care`, `#sizing`) |
| any unknown URL / product slug | Custom 404 ("Lost in the wardrobe.") with a real HTTP 404 status |

Storefront behaviour:

- **Cart drawer** slides in when an item is added, closes on route change or `Escape`, and links to `/cart` and `/checkout`.
- **Cart** is a module-level external store (`useSyncExternalStore`) persisted to `localStorage` under `aurel:cart:v1`, and syncs across tabs. Reloading keeps the bag.
- **Demo checkout** validates required fields, stores the placed order in `sessionStorage` (`aurel:last-order`), clears the cart and redirects to the confirmation page.
- **Shipping rules** live in `src/lib/products.ts`: free standard shipping on orders over **$150**, otherwise $8 standard; express delivery is $18.
- **Fully responsive** (mobile menu, stacked layouts, no horizontal overflow), keyboard operable, and checked with axe-core — no accessibility violations on the main pages.

## Project structure

```
src/
  app/
    layout.tsx            Root layout: fonts, metadata, providers, header/footer/drawer
    globals.css           Design tokens + shared primitives (buttons, forms, grid, animations)
    page.tsx              Home page
    home.module.css
    shop/page.tsx         Shop page (renders ShopClient)
    product/[slug]/page.tsx
    cart/, checkout/      Cart, checkout and success pages (+ their client components & CSS)
    about/page.tsx
    not-found.tsx         Custom 404
    icon.svg              Favicon monogram
  components/
    Header.tsx / Footer.tsx / CartDrawer.tsx
    CartProvider.tsx      Cart store, persistence, drawer state
    GarmentArt.tsx        Hand-drawn inline SVG garment illustrations
    ProductCard.tsx / ProductDetail.tsx / ShopClient.tsx / QuantityStepper.tsx / Newsletter.tsx
    *.module.css          Scoped styles per component
  lib/
    products.ts           Catalogue, categories, colours, shipping constants
    format.ts             Price formatting
    order.ts              Demo OrderRecord type + sessionStorage key
  proxy.ts                Rejects unknown /product/:slug requests with a real 404
```

## Customising

### Rename the brand

The name "AUREL" appears in `src/app/layout.tsx` (metadata/title), `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/app/page.tsx`, and a few page/hero/confirmation strings. Replace the wordmark text there (and `src/app/icon.svg` for the monogram). Padding/letter-spacing for the wordmark sits in `header.module.css` / `footer.module.css`.

### Edit products

Everything product-related is in `src/lib/products.ts`: name, slug, price, category, description, details, colours (`name` + `hex`), available sizes, badge, and which illustration to use. Adding a product there automatically picks it up in the shop, related products, static generation (`generateStaticParams`), and the 404 allow-list in `src/proxy.ts`.

### Product imagery

All nine garments are drawn in code in `src/components/GarmentArt.tsx` — each illustration takes colour and background props, so changing a product's palette changes the artwork. To use photography instead, swap the `<GarmentArt />` usage in `src/components/ProductCard.tsx` and `ProductDetail.tsx` for an `<img>` / `next/image`.

### Design tokens

Edit the CSS custom properties at the top of `src/app/globals.css` (`--paper`, `--ink`, `--muted`, `--line`, font families, easing) to shift the whole palette or typography.

## Good to know

- `next.config.ts` enables `cacheComponents` and `partialPrefetching`; pages are prerendered and streamed. Because unknown product slugs must return a true 404 before streaming starts, `src/proxy.ts` performs a fast allow-list check against the catalogue.
- The newsletter form is a front-end demo (confirmation message only, no network request).
- The checkout card inputs are test placeholders only; do not enter real card details.
- Copy and the `hello@aurel.studio` email address are placeholders ready to be replaced.
