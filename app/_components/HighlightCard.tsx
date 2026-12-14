import type { Highlight } from "../_content/about";

export default function HighlightCard({ item }: { item: Highlight }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6 [grid-area:1/1]">
      <h3 className="font-serif text-card-title font-medium text-ink">
        {item.title}
      </h3>
      <p className="text-card text-ink-soft">{item.body}</p>
    </div>
  );
}
