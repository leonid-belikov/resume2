import { socialLinks } from "../_content/contacts";
import { jobTitle } from "../_content/role";
import { keywords, siteUrl } from "../_content/seo";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Leonid Belikov",
  jobTitle,
  url: siteUrl,
  knowsAbout: keywords,
  sameAs: socialLinks.map(({ href }) => href),
};

export default function PersonJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
    />
  );
}
