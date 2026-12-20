import { formatCtaLabel, type EngagementFormat } from "../_content/formats";
import FormatBlock from "./FormatBlock";

const checklistIcon =
  "M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17M11 6h10M11 12h10M11 18h10";
const calendarIcon =
  "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M8 3v4M16 3v4";
const messageIcon =
  "M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7l-4 4V6a2 2 0 0 1 2-2z";

export default function FormatSection({ format }: { format: EngagementFormat }) {
  const titleId = `${format.id}-title`;
  return (
    // The scroll margin matches the row height of the sticky SiteHeader.
    <section
      id={format.id}
      aria-labelledby={titleId}
      className="scroll-mt-16 border-t border-line py-10 md:scroll-mt-21 lg:py-14"
    >
      <h2 id={titleId} className="mb-6 font-serif text-h2 font-medium text-ink">
        {format.title}
      </h2>
      <div className="grid grid-cols-1 gap-6 text-card text-ink-soft lg:grid-cols-3 lg:gap-8">
        <FormatBlock title="What's included" iconPath={checklistIcon}>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-ink-disabled">
            {format.included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </FormatBlock>
        <FormatBlock title="Timing and rhythm" iconPath={calendarIcon}>
          <p>{format.timing}</p>
        </FormatBlock>
        <FormatBlock title="How we start" iconPath={messageIcon}>
          <p>{format.start}</p>
        </FormatBlock>
      </div>
      <div className="mt-8 flex justify-center lg:justify-start">
        <a
          href="#contact"
          className="inline-flex min-h-11 w-full max-w-100 items-center justify-center rounded-full border border-line-strong bg-surface px-[22px] text-ui text-ink no-underline lg:w-auto"
        >
          {formatCtaLabel}
        </a>
      </div>
    </section>
  );
}
