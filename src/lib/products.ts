export type Category = "Tops" | "Bottoms" | "Outerwear" | "Accessories";

export type GarmentType =
  | "tee"
  | "crewneck"
  | "shirt"
  | "trouser"
  | "denim"
  | "jacket"
  | "knit"
  | "beanie"
  | "tote";

export type ProductColor = {
  name: string;
  hex: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: Category;
  art: GarmentType;
  artBg: string;
  description: string;
  details: string[];
  fabric: string;
  sizes: string[];
  colors: ProductColor[];
  badge?: string;
  featured?: boolean;
};

export const categories: Category[] = [
  "Tops",
  "Bottoms",
  "Outerwear",
  "Accessories",
];

const apparelSizes = ["XS", "S", "M", "L", "XL"];

export const products: Product[] = [
  {
    id: "p-tee",
    slug: "everyday-tee",
    name: "The Everyday Tee",
    price: 48,
    category: "Tops",
    art: "tee",
    artBg: "#e2d8c8",
    description:
      "Our house tee, cut boxy through the body with a slightly dropped shoulder. Garment-dyed for a soft, lived-in hand from the very first wear.",
    details: [
      "Boxy fit with a dropped shoulder",
      "Ribbed neckline, twin-needle hems",
      "Garment-dyed for depth of colour",
      "Model wears size M",
    ],
    fabric:
      "220gsm organic cotton jersey. Machine wash cold, inside out. Line dry. Warm iron if needed.",
    sizes: apparelSizes,
    colors: [
      { name: "Bone", hex: "#d9cfbb" },
      { name: "Ink", hex: "#26241f" },
      { name: "Clay", hex: "#a9603f" },
    ],
    badge: "Bestseller",
    featured: true,
  },
  {
    id: "p-crew",
    slug: "heavyweight-crew",
    name: "Heavyweight Crew",
    price: 92,
    category: "Tops",
    art: "crewneck",
    artBg: "#d8cdba",
    description:
      "A substantial crewneck with a dry, compact hand. Built with raglan shoulders and a ribbed collar that holds its shape season after season.",
    details: [
      "Relaxed fit, true to size",
      "Raglan sleeves with ribbed cuffs",
      "Heavy ribbed collar and hem",
      "Model wears size L",
    ],
    fabric:
      "480gsm brushed cotton fleece. Machine wash cold. Reshape while damp, dry flat.",
    sizes: apparelSizes,
    colors: [
      { name: "Oat", hex: "#d6c8ae" },
      { name: "Moss", hex: "#5e6650" },
      { name: "Ink", hex: "#26241f" },
    ],
    featured: true,
  },
  {
    id: "p-overshirt",
    slug: "studio-overshirt",
    name: "Studio Overshirt",
    price: 128,
    category: "Tops",
    art: "shirt",
    artBg: "#dfd3c0",
    description:
      "Part shirt, part light jacket. A softly structured layer in brushed cotton twill with a camp collar, patch pocket, and corozo buttons.",
    details: [
      "Relaxed, straight fit",
      "Camp collar with corozo buttons",
      "Single chest patch pocket",
      "Model wears size M",
    ],
    fabric:
      "280gsm brushed cotton twill. Machine wash cold, gentle cycle. Hang dry.",
    sizes: apparelSizes,
    colors: [
      { name: "Sand", hex: "#c2b096" },
      { name: "Slate", hex: "#6c7278" },
      { name: "Ink", hex: "#26241f" },
    ],
  },
  {
    id: "p-trouser",
    slug: "relaxed-trouser",
    name: "Relaxed Trouser",
    price: 145,
    category: "Bottoms",
    art: "trouser",
    artBg: "#d5c9b5",
    description:
      "An easy, straight-leg trouser with a high rise and a clean front. Cut from a dry cotton-linen that breaks in beautifully with wear.",
    details: [
      "High rise, straight leg",
      "Hook-and-bar closure, clean front",
      "Side seam pockets, two back welt pockets",
      "Inseam 30\", model wears size M",
    ],
    fabric:
      "Cotton-linen blend (68% cotton, 32% linen). Dry clean or cold wash. Line dry.",
    sizes: apparelSizes,
    colors: [
      { name: "Stone", hex: "#b5a891" },
      { name: "Ink", hex: "#26241f" },
      { name: "Olive", hex: "#656b4c" },
    ],
    featured: true,
  },
  {
    id: "p-denim",
    slug: "wide-leg-denim",
    name: "Wide-Leg Denim",
    price: 165,
    category: "Bottoms",
    art: "denim",
    artBg: "#ccd2d5",
    description:
      "A generous wide leg in rigid Japanese selvedge. Designed to sit high on the waist and fall cleanly to the floor.",
    details: [
      "High rise, wide leg",
      "Rigid 13oz Japanese selvedge denim",
      "Contrast topstitching and copper rivets",
      "Inseam 31\", model wears size M",
    ],
    fabric:
      "100% cotton selvedge denim. Wash sparingly, cold, inside out. Hang dry.",
    sizes: apparelSizes,
    colors: [
      { name: "Washed Blue", hex: "#7f93a6" },
      { name: "Ecru", hex: "#e0d5c1" },
      { name: "Ink", hex: "#26241f" },
    ],
  },
  {
    id: "p-jacket",
    slug: "field-jacket",
    name: "Field Jacket",
    price: 210,
    category: "Outerwear",
    art: "jacket",
    artBg: "#d9c6b7",
    description:
      "A four-season layer inspired by workwear. Cut with room to move, finished with a two-way zip, stand collar, and deep patch pockets.",
    details: [
      "Easy fit with room for a knit underneath",
      "Two-way metal zip and stand collar",
      "Two large patch pockets",
      "Model wears size M",
    ],
    fabric:
      "Waxed organic cotton canvas. Spot clean or professional clean. Reproof seasonally.",
    sizes: apparelSizes,
    colors: [
      { name: "Olive", hex: "#656b4c" },
      { name: "Clay", hex: "#a9603f" },
      { name: "Charcoal", hex: "#3d3d3a" },
    ],
    badge: "New",
    featured: true,
  },
  {
    id: "p-knit",
    slug: "merino-knit",
    name: "Merino Knit",
    price: 155,
    category: "Tops",
    art: "knit",
    artBg: "#ddd6c7",
    description:
      "A fine-gauge merino crew with a neat, purposeful shape. Light enough to layer, warm enough to wear alone from October through March.",
    details: [
      "Regular fit with a set-in sleeve",
      "Fully fashioned, linked shoulders",
      "Ribbed collar, cuffs, and hem",
      "Model wears size M",
    ],
    fabric:
      "100% extra-fine merino wool. Hand wash cold or wool cycle. Dry flat.",
    sizes: apparelSizes,
    colors: [
      { name: "Ecru", hex: "#e0d5c1" },
      { name: "Charcoal", hex: "#3d3d3a" },
      { name: "Moss", hex: "#5e6650" },
    ],
  },
  {
    id: "p-beanie",
    slug: "wool-beanie",
    name: "Wool Beanie",
    price: 54,
    category: "Accessories",
    art: "beanie",
    artBg: "#e0d3c3",
    description:
      "A close-fitting beanie in soft lambswool, knitted in the round with a deep folded brim. The kind of thing that lives in your coat pocket all winter.",
    details: [
      "One size, close fit",
      "Deep folded brim",
      "Knitted in a family-run mill",
      "Unlined",
    ],
    fabric: "100% lambswool. Hand wash cool. Dry flat away from heat.",
    sizes: ["One size"],
    colors: [
      { name: "Ink", hex: "#26241f" },
      { name: "Clay", hex: "#a9603f" },
      { name: "Bone", hex: "#d9cfbb" },
    ],
  },
  {
    id: "p-tote",
    slug: "canvas-tote",
    name: "Canvas Tote",
    price: 68,
    category: "Accessories",
    art: "tote",
    artBg: "#dcd1bd",
    description:
      "A generous everyday carry in heavyweight cotton canvas. Flat base, reinforced handles, and an interior pocket for the small things.",
    details: [
      "38 × 42 × 12 cm",
      "Heavyweight 18oz cotton canvas",
      "Reinforced webbing handles",
      "Interior slip pocket",
    ],
    fabric: "100% cotton canvas. Spot clean with cold water and mild soap.",
    sizes: ["One size"],
    colors: [
      { name: "Natural", hex: "#cfc0a0" },
      { name: "Ink", hex: "#26241f" },
      { name: "Olive", hex: "#656b4c" },
    ],
    badge: "New",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts(limit = 4): Product[] {
  return products.filter((product) => product.featured).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = products.filter(
    (item) => item.id !== product.id && item.category === product.category,
  );
  const others = products.filter(
    (item) => item.id !== product.id && item.category !== product.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export const FREE_SHIPPING_THRESHOLD = 150;
export const STANDARD_SHIPPING = 8;
export const EXPRESS_SHIPPING = 18;
