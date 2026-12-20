import type { Metadata } from "next";
import { connection } from "next/server";
import AboutHero from "../_components/AboutHero";
import AboutHighlights from "../_components/AboutHighlights";
import AboutSummary from "../_components/AboutSummary";
import SiteHeader from "../_components/SiteHeader";
import ViewSwitch from "../_components/ViewSwitch";
import { pageSeo } from "../_content/seo";

export const metadata: Metadata = {
  title: pageSeo.about.title,
  description: pageSeo.about.description,
};

export default async function About() {
  // Render per request: the view mode comes from `?view`, so the first paint shows it.
  await connection();
  return (
    <>
      <SiteHeader viewSwitch={<ViewSwitch />} />
      <div className="page-container flex flex-1 flex-col">
        <main className="flex flex-1 flex-col pb-8">
          <AboutHero />
          <AboutSummary />
          <AboutHighlights />
        </main>
      </div>
    </>
  );
}
