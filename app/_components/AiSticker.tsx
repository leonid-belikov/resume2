import type { View } from "../_content/about";
import ModeItem from "./ModeItem";

export default function AiSticker({ name, view }: { name: string; view: View }) {
  return (
    <ModeItem
      as="li"
      view={view}
      className="relative top-[5px] inline-flex -rotate-2 items-center rounded-sticker bg-ai-sticker px-2.5 py-1.5 font-mono text-label/[1.3] font-bold tracking-[1px] text-ink uppercase shadow-sticker-chip"
    >
      {name}
    </ModeItem>
  );
}
