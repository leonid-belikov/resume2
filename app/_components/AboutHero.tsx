import { aboutHero } from "../_content/about";
import { resumeHref } from "../_content/resume";
import AiMarker from "./AiMarker";
import ModeItem from "./ModeItem";

export default function AboutHero() {
  const { name, title, aiLine, availability } = aboutHero;
  return (
    <section className="flex flex-col items-center gap-8 pt-10 pb-14 lg:flex-row lg:gap-12 lg:py-25">
      <div className="flex min-w-0 flex-1 flex-col items-center self-stretch text-center lg:justify-end">
        <ModeItem as="div" view={name.view}>
          <h1 className="font-serif text-display font-medium tracking-[-0.01em] text-ink">
            {name.text}
          </h1>
        </ModeItem>
        <ModeItem
          as="p"
          view={title.view}
          className="mt-2.5 font-serif text-subtitle text-ink-soft"
        >
          {title.text}
        </ModeItem>
        <ModeItem as="p" view={aiLine.view} className="mt-7 max-w-full">
          <AiMarker className="text-ui/[1.6] tracking-[1.5px] uppercase md:text-lead/[1.6] md:tracking-[3px] lg:whitespace-nowrap">
            {aiLine.text}
          </AiMarker>
        </ModeItem>
        <div className="mt-8 flex w-full flex-col items-stretch gap-3.5 rounded-media border border-line bg-surface p-4 text-left md:w-auto md:max-w-full md:flex-row md:flex-wrap md:items-center md:justify-center md:gap-x-5 md:gap-y-3 md:rounded-full md:py-2.5 md:pr-6 md:pl-2.5">
          <a
            href={resumeHref}
            className="inline-flex min-h-12 flex-none items-center justify-center rounded-full bg-ink px-6 text-ui font-medium text-paper no-underline hover:text-paper"
          >
            Download resume
          </a>
          <ModeItem
            as="p"
            view={availability.view}
            className="flex items-baseline gap-2.5 text-small/[1.45] text-ink"
          >
            <span
              aria-hidden="true"
              className="size-2 flex-none -translate-y-px rounded-full bg-status-open"
            />
            <span>
              <span className="block">{availability.text}</span>
              <span className="block text-ink-muted">
                {availability.additionalText}
              </span>
            </span>
          </ModeItem>
        </div>
      </div>

      <div className="order-first flex w-full justify-center lg:order-none lg:w-auto lg:flex-[0_1_320px]">
        <div className="relative flex aspect-[4/5] w-full max-w-45 items-center justify-center rounded-media border border-line bg-placeholder lg:max-w-80">
          <span className="text-label text-ink-muted">[PORTRAIT]</span>
          <ModeItem
            view="now"
            className="absolute inset-x-[18%] top-[22%] flex h-[16%] items-center justify-center rounded-full border-2 border-dashed border-ai-accent"
          >
            <span
              aria-hidden="true"
              className="bg-placeholder px-1.5 text-xs text-ai-accent"
            >
              AI layer
            </span>
          </ModeItem>
        </div>
      </div>
    </section>
  );
}
