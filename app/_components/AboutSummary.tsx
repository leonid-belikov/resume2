import { skillGroups, summaryParagraphs } from "../_content/about";
import AiMarker from "./AiMarker";
import AiSticker from "./AiSticker";
import ModeItem from "./ModeItem";

export default function AboutSummary() {
  return (
    <section className="border-t border-line pt-14 pb-12 lg:pt-25 lg:pb-16">
      <h2 className="mb-5 font-serif text-h2 font-medium text-ink">Summary</h2>
      <div className="flex flex-col gap-8">
        <div className="flex max-w-180 flex-col gap-3.5 lg:max-w-none">
          {summaryParagraphs.map((p) =>
            p.view === "now" ? (
              <ModeItem as="p" key={p.text} view={p.view}>
                <AiMarker className="text-body/[1.75]">{p.text}</AiMarker>
              </ModeItem>
            ) : (
              <ModeItem
                as="p"
                key={p.text}
                view={p.view}
                className="text-body text-ink"
              >
                {p.text}
              </ModeItem>
            ),
          )}
        </div>
        <aside
          aria-labelledby="skills-title"
          className="flex flex-col gap-6 rounded-2xl bg-surface-muted px-5 pt-6 pb-7 lg:px-7 lg:pt-7 lg:pb-8"
        >
          <h3
            id="skills-title"
            className="text-label font-medium tracking-[0.08em] text-ink-muted uppercase"
          >
            Skills
          </h3>
          <dl className="flex flex-col gap-5 lg:gap-3.5">
            {skillGroups.map((group) => (
              // Rows keep room for a wrapped line of AI stickers so groups stay evenly spaced.
              <div
                key={group.name}
                className="grid grid-cols-1 items-start gap-2.5 lg:min-h-18 lg:grid-cols-[200px_1fr] lg:gap-x-6 lg:gap-y-2"
              >
                <dt className="text-small/[1.3] text-ink-soft lg:pt-[7px]">
                  {group.name}
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-2 text-small/[1.3] text-ink">
                    {group.skills.map((skill) =>
                      skill.view === "now" ? (
                        <AiSticker key={skill.name} name={skill.name} view={skill.view} />
                      ) : (
                        <ModeItem
                          as="li"
                          key={skill.name}
                          view={skill.view}
                          className="rounded-full border border-line bg-surface px-3 py-1.5"
                        >
                          {skill.name}
                        </ModeItem>
                      ),
                    )}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
