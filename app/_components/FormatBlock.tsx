import type { ReactNode } from "react";

export default function FormatBlock({
  title,
  iconPath,
  children,
}: {
  title: string;
  /** Path data for a 24×24 outline icon. */
  iconPath: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-2.5 flex items-center gap-2.5 font-serif text-card-title font-medium text-ink-muted">
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          // Raised to center the icon on the capital letters, not on the line box.
          className="flex-none -translate-y-0.5 text-ink"
        >
          <path d={iconPath} />
        </svg>
        {title}
      </h3>
      {children}
    </div>
  );
}
