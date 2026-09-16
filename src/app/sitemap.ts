import type { MetadataRoute } from "next";
import { absoluteUrl, sitemapPages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // No build timestamp: lastmod must reflect a real content change.
  return sitemapPages.map((page) => ({
    url: absoluteUrl(page.path),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
