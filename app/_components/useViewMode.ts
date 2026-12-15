"use client";

import { useSearchParams } from "next/navigation";
import { parseViewMode } from "../_content/about";

// The URL is the only state: ViewSwitch updates it with history.replaceState.
export function useViewMode() {
  return parseViewMode(useSearchParams().get("view"));
}
