import type { EngagementFormat } from "../_content/formats";

const blockTitleClass =
  "mb-2.5 text-label font-medium tracking-[0.08em] text-ink-muted uppercase";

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
        <div>
          <h3 className={blockTitleClass}>What&apos;s included</h3>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-ink-disabled">
            {format.included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={blockTitleClass}>Timing and rhythm</h3>
          <p>{format.timing}</p>
        </div>
        <div>
          <h3 className={blockTitleClass}>How we start</h3>
          <p>{format.start}</p>
        </div>
      </div>
    </section>
  );
}
