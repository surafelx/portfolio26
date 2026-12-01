import type { MetadataRoute } from "next";
import { articles } from "@/content/articles";
import { pillars, profile } from "@/content/site";

/** The home page, the five rooms, the map and the essays. Tailored /for/ pages stay out on purpose. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl;
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    ...pillars.map((p) => ({ url: `${base}/${p.id}`, priority: p.id === "work" ? 0.9 : 0.7 })),
    { url: `${base}/map`, priority: 0.5 },
    ...articles.map((a) => ({ url: `${base}/writing/${a.id}`, lastModified: new Date(a.publishedAt), priority: 0.6 })),
  ];
}
