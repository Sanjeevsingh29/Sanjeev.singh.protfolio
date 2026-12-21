import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolio";

/** Generates /sitemap.xml for search engine indexing of the canonical portfolio URL. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: portfolioData.siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
