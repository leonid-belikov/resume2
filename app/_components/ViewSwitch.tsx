"use client";

import type { MouseEvent } from "react";
import type { ViewMode } from "../_content/about";
import { useViewMode } from "./useViewMode";

const options: { mode: ViewMode; label: string; href: string; activeClass: string }[] = [
  { mode: "before", label: "Before", href: "/about?view=before", activeClass: "bg-ink text-paper hover:text-paper" },
  { mode: "now", label: "Now", href: "/about", activeClass: "bg-ai-sticker text-ink" },
];

export default function ViewSwitch() {
  const mode = useViewMode();

  // Plain links work without JS; with JS the mode changes in place, with no server request.
  const onClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.history.replaceState(null, "", href);
  };

  return (
    <div
      role="group"
      aria-label="View mode: before or now with AI"
      className="inline-flex flex-none gap-0.5 rounded-full border border-line bg-surface p-[3px]"
    >
      {options.map((option) => {
        const active = option.mode === mode;
        return (
          <a
            key={option.mode}
            href={option.href}
            aria-current={active || undefined}
            onClick={(event) => onClick(event, option.href)}
            // Compact until lg: at the desktop size the header doesn't fit one row near 768px.
            className={`inline-flex min-h-11 min-w-16 items-center justify-center rounded-full px-3 py-1.5 text-small no-underline lg:min-w-20 lg:px-4 ${
              active ? option.activeClass : "text-ink-muted"
            }`}
          >
            {option.label}
          </a>
        );
      })}
    </div>
  );
}
