import type { MetadataRoute } from "next";
import { pageSeo, siteUrl } from "./_content/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pageSeo).map(({ path }) => ({
    url: new URL(path, siteUrl).href,
  }));
}
