import type { MetadataRoute } from "next";
import { CATEGORIES, PRODUCTS, productPath } from "@/lib/catalog";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") =>
    ({ url: `${SITE.url}${path}`, lastModified: now, changeFrequency, priority });
  return [
    page("", 1, "weekly"),
    page("/products", 0.9, "weekly"),
    ...CATEGORIES.map((c) => page(`/products/${c.slug}`, 0.9, "weekly")),
    ...PRODUCTS.map((p) => page(productPath(p), 0.8)),
    page("/get-quote", 0.8),
    page("/quality-assurance", 0.7),
    page("/shipping", 0.7),
    page("/about", 0.6),
    page("/contact", 0.6),
    page("/privacy-policy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
