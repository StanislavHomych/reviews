import type { MetadataRoute } from "next";
import { reviews } from "@/lib/reviews";
import { categories } from "@/lib/categories";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/reviews", "/categories", "/best", "/compare", "/about", "/methodology"];

  const base = staticPages.map((path) => ({
    url: `${site.url}${path}/`.replace(/\/\/$/, "/"),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const reviewPages = reviews.map((r) => ({
    url: `${site.url}/reviews/${r.slug}/`,
    lastModified: r.lastUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const categoryPages = categories.map((c) => ({
    url: `${site.url}/categories/${c.slug}/`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...base, ...categoryPages, ...reviewPages];
}
