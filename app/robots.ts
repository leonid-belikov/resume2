import type { MetadataRoute } from "next";
import { siteUrl } from "./_content/seo";
import { isProductionSite } from "./_lib/siteEnv";

export default function robots(): MetadataRoute.Robots {
  return {
    // Crawling stays allowed outside production: a blocked crawler never sees the noindex tag.
    rules: { userAgent: "*", allow: "/" },
    sitemap: isProductionSite()
      ? new URL("/sitemap.xml", siteUrl).href
      : undefined,
  };
}
