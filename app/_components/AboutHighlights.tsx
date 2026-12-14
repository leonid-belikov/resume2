import { highlights, isShown, type ViewMode } from "../_content/about";
import HighlightCard from "./HighlightCard";
import HighlightSticker from "./HighlightSticker";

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
            <HighlightCard item={item} />
          </div>
          <HighlightSticker item={sticker} />
        </div>,
      ];
    }
    if (!isShown(item, mode)) return [];
    return [
      <div key={item.id} className="grid">
        {item.view === "now" ? (
          <HighlightSticker item={item} />
        ) : (
          <HighlightCard item={item} />
        )}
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
