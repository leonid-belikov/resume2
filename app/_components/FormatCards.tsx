import Link from "next/link";
import { engagementFormats } from "../_content/formats";
import ArrowIcon from "./ArrowIcon";

export default function FormatCards() {
  return (
    <nav
      aria-label="Engagement formats"
      className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3"
    >
      {engagementFormats.map((format) => (
        <Link
          key={format.id}
          href={`/services#${format.id}`}
          className="flex min-h-11 flex-col gap-1.5 rounded-tile border border-line bg-surface px-5 py-[18px] no-underline"
        >
          <span className="flex items-center justify-between gap-2">
            <span className="font-serif text-format-title text-ink">
              {format.title}
            </span>
            <ArrowIcon size={16} className="text-ink-muted" />
          </span>
          <span className="text-small/normal text-ink-muted">{format.summary}</span>
        </Link>
      ))}
    </nav>
  );
}
