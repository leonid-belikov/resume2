import FormatSection from "../../_components/FormatSection";
import {
  engagementFormats,
  servicesCta,
  servicesIntro,
} from "../../_content/formats";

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
      <div className="flex flex-col items-center gap-6 border-t border-line pt-10 text-center lg:pt-14">
        <p className="max-w-140 font-serif text-subtitle text-ink">
          {servicesCta.text}
        </p>
        <a
          href="#contact"
          className="inline-flex min-h-11 w-full max-w-100 items-center justify-center rounded-full bg-ink px-[22px] text-ui text-paper no-underline lg:w-auto"
        >
          {servicesCta.linkLabel}
        </a>
      </div>
    </main>
  );
}
