"use client";

import Portrait from "./Portrait";
import { useViewMode } from "./useViewMode";

export default function AboutPortrait({ className }: { className?: string }) {
  return <Portrait view={useViewMode()} className={className} />;
}
