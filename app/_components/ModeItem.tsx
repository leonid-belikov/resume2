"use client";

import type { ReactNode } from "react";
import { isShown, type View } from "../_content/about";
import { useViewMode } from "./useViewMode";

// Inactive items keep their space from md up, so switching doesn't move the layout.
const inactiveClass =
  "transition-[opacity,visibility] duration-180 motion-reduce:transition-none data-inactive:invisible data-inactive:opacity-0 max-md:data-inactive:hidden";

export default function ModeItem({
  view,
  as: Tag = "div",
  className = "",
  children,
}: {
  view: View;
  as?: "div" | "p" | "li";
  className?: string;
  children: ReactNode;
}) {
  const inactive = !isShown({ view }, useViewMode());
  return (
    <Tag
      className={`${inactiveClass} ${className}`}
      data-inactive={inactive || undefined}
      aria-hidden={inactive || undefined}
      inert={inactive}
    >
      {children}
    </Tag>
  );
}
