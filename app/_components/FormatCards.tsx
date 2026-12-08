import Link from "next/link";
import ArrowIcon from "./ArrowIcon";

const formats = [
  { id: "one-off", title: "One-off task", text: "A fix, a feature or an audit." },
  { id: "short-term", title: "Short-term project", text: "A few weeks, a defined scope." },
  { id: "long-term", title: "Long-term engagement", text: "Part of your team, month to month." },
  { id: "consulting", title: "Consulting", text: "Architecture, code review, team workflow." },
];

export default function FormatCards() {
  return (
    <nav
      aria-label="Engagement formats"
      className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3"
    >
      {formats.map((format) => (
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
          <span className="text-small/normal text-ink-muted">{format.text}</span>
        </Link>
      ))}
    </nav>
  );
}
