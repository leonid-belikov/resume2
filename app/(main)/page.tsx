import type { Metadata } from "next";
import FormatCards from "../_components/FormatCards";
import Hero from "../_components/Hero";
import PersonJsonLd from "../_components/PersonJsonLd";
import { pageSeo } from "../_content/seo";

export const metadata: Metadata = {
  description: pageSeo.home.description,
};

export default function Home() {
  return (
    <main className="flex flex-1 flex-col gap-10 pt-8 pb-12 lg:gap-12 lg:pt-18">
      <PersonJsonLd />
      <Hero />
      <FormatCards />
    </main>
  );
}
