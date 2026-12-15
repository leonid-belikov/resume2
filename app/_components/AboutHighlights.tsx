import { highlights } from "../_content/about";
import CoveredCard from "./CoveredCard";
import HighlightCard from "./HighlightCard";
import HighlightSticker from "./HighlightSticker";
import ModeItem from "./ModeItem";

export default function AboutHighlights() {
  const slots = highlights.flatMap((item) => {
    // A covering sticker is drawn in the slot of the card it covers.
    if (item.covers && highlights.some((h) => h.id === item.covers)) return [];
    const sticker = highlights.find((h) => h.covers === item.id);
    if (sticker) {
      return [
        <div key={item.id} className="grid">
          <CoveredCard coveredBy={sticker.view}>
            <HighlightCard item={item} />
          </CoveredCard>
          <ModeItem view={sticker.view} className="grid [grid-area:1/1]">
            <HighlightSticker item={sticker} />
          </ModeItem>
        </div>,
      ];
    }
    return [
      <ModeItem key={item.id} view={item.view} className="grid">
        {item.view === "now" ? (
          <HighlightSticker item={item} />
        ) : (
          <HighlightCard item={item} />
        )}
      </ModeItem>,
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
