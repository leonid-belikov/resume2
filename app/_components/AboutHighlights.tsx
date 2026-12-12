import {
  highlights,
  isShown,
  type Highlight,
  type ViewMode,
} from "../_content/about";

function Card({ item }: { item: Highlight }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6 [grid-area:1/1]">
      <h3 className="font-serif text-card-title font-medium text-ink">
        {item.title}
      </h3>
      <p className="text-card text-ink-soft">{item.body}</p>
    </div>
  );
}

function Sticker({ item }: { item: Highlight }) {
  return (
    <div className="relative top-[15px] z-1 flex min-h-68 -rotate-[1.2deg] flex-col gap-2.5 self-start rounded-sticker bg-ai-sticker p-6 font-mono shadow-sticker-card [grid-area:1/1]">
      <h3 className="text-card/[1.5] font-bold tracking-[2px] text-ink uppercase">
        {item.title}
      </h3>
      <p className="text-ui/[1.65] text-ai-sticker-ink">
        {item.body}
        {item.link && (
          <>
            {" "}
            <a
              href={item.link.href}
              className="text-ink underline-offset-3"
            >
              {item.link.label}
            </a>
            .
          </>
        )}
      </p>
    </div>
  );
}

export default function AboutHighlights({ mode }: { mode: ViewMode }) {
  const coveringSticker = (id: string) =>
    highlights.find((h) => h.covers === id && isShown(h, mode));

  const slots = highlights.flatMap((item) => {
    // A covering sticker is drawn in the slot of the card it covers.
    if (item.covers && highlights.some((h) => h.id === item.covers)) return [];
    const sticker = coveringSticker(item.id);
    if (sticker) {
      return [
        <div key={item.id} className="grid">
          <div aria-hidden="true" inert className="grid [grid-area:1/1]">
            <Card item={item} />
          </div>
          <Sticker item={sticker} />
        </div>,
      ];
    }
    if (!isShown(item, mode)) return [];
    return [
      <div key={item.id} className="grid">
        {item.view === "now" ? <Sticker item={item} /> : <Card item={item} />}
      </div>,
    ];
  });

  return (
    <section className="border-t border-line pt-14 pb-12 lg:pt-25 lg:pb-16">
      <h2 className="mb-6 font-serif text-h2 font-medium text-ink">
        Highlights
      </h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
        {slots}
      </div>
    </section>
  );
}
