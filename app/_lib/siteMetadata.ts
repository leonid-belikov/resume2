import type { Metadata } from "next";
import { jobTitle } from "../_content/role";
import { ogImage, siteUrl } from "../_content/seo";
import { isProductionSite } from "./siteEnv";

/**
 * Metadata shared by all pages. Pages set only `title` and `description`:
 * an `openGraph` or `alternates` object in a page would replace the whole one from here.
 */
export function siteMetadata(): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `Leonid Belikov — ${jobTitle}`,
      template: `%s — Leonid Belikov, ${jobTitle}`,
    },
    // "./" is the path of the current page, without the query.
    alternates: { canonical: "./" },
    openGraph: {
      type: "website",
      siteName: "Leonid Belikov",
      locale: "en_US",
      url: "./",
      images: [ogImage],
    },
    twitter: { card: "summary_large_image" },
    robots: isProductionSite() ? undefined : { index: false, follow: false },
  };
}
