import { NextResponse, type NextRequest } from "next/server";
import { products } from "@/lib/products";

const productSlugs = new Set(products.map((product) => product.slug));

/**
 * With Cache Components, a `notFound()` thrown inside the product page runs
 * after the static shell has started streaming, so the first response would
 * still carry a 200 (a "soft 404"). The catalogue is a fixed list, so reject
 * unknown slugs here, before streaming starts, with a real 404.
 */
export function proxy(request: NextRequest) {
  let slug = request.nextUrl.pathname.split("/")[2] ?? "";
  try {
    slug = decodeURIComponent(slug);
  } catch {
    slug = "";
  }

  if (!productSlugs.has(slug)) {
    return NextResponse.rewrite(new URL("/not-found", request.url), {
      status: 404,
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/product/:slug",
};
