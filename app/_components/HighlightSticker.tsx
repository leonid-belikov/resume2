import type { Highlight } from "../_content/about";

export default function HighlightSticker({ item }: { item: Highlight }) {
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
