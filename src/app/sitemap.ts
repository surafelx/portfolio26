import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { siteUrl } from "@/lib/site-url";

/** The home page and the articles. Tailored /for/ pages stay out on purpose. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    ...articles.map((a) => ({ url: `${base}/articles/${a.id}`, lastModified: new Date(a.publishedAt), priority: 0.6 })),
  ];
}
