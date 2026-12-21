import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolio";

/** Generates /robots.txt allowing search engine crawling and pointing to the XML sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${portfolioData.siteUrl}/sitemap.xml`,
    host: portfolioData.siteUrl,
  };
}
