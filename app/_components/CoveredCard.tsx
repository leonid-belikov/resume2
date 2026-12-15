"use client";

import type { ReactNode } from "react";
import { isShown, type View } from "../_content/about";
import { useViewMode } from "./useViewMode";

/** A card that stays visible under a sticker, but is hidden from assistive tech while the sticker shows. */
export default function CoveredCard({
  coveredBy,
  children,
}: {
  coveredBy: View;
  children: ReactNode;
}) {
  const covered = isShown({ view: coveredBy }, useViewMode());
  return (
    <div
      aria-hidden={covered || undefined}
      inert={covered}
      className="grid [grid-area:1/1]"
    >
      {children}
    </div>
  );
}
