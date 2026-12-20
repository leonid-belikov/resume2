import type { Metadata } from "next";
import FormatSection from "../../_components/FormatSection";
import {
  engagementFormats,
  servicesCta,
  servicesIntro,
} from "../../_content/formats";
import { pageSeo } from "../../_content/seo";

export const metadata: Metadata = {
  title: pageSeo.services.title,
  description: pageSeo.services.description,
};

export default function Services() {
  return (
    <main className="flex flex-1 flex-col pt-10 pb-12 lg:pt-18">
      <div className="flex flex-col gap-5 pb-10 lg:pb-14">
        <h1 className="font-serif text-display font-medium tracking-[-0.01em] text-ink">
          {servicesIntro.title}
        </h1>
        <p className="max-w-140 text-lead text-ink-soft">{servicesIntro.text}</p>
      </div>
      {engagementFormats.map((format) => (
        <FormatSection key={format.id} format={format} />
      ))}
      {/* No button: the contact block is right below, in the footer. */}
      <p className="border-t border-line pt-10 text-center font-serif text-subtitle text-ink lg:pt-14">
        {servicesCta.question} <br />
        {servicesCta.answer}
      </p>
    </main>
  );
}
