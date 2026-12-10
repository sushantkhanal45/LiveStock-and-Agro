import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/content/products";
import { ROUTES } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: ROUTES.home, priority: 1 },
    { path: ROUTES.products, priority: 0.9 },
    { path: ROUTES.wholesale, priority: 0.8 },
    { path: ROUTES.contact, priority: 0.8 },
    { path: ROUTES.about, priority: 0.7 },
    { path: ROUTES.operations, priority: 0.7 },
    ...PRODUCTS.map((p) => ({ path: ROUTES.product(p.slug), priority: 0.8 })),
  ];

  return pages.map(({ path, priority }) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority,
  }));
}
