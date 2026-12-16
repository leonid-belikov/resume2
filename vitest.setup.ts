import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

// jsdom has no Next router. Like Next, useSearchParams follows the URL,
// including history.replaceState calls.
vi.mock("next/navigation", async (importOriginal) => {
  const { useMemo, useSyncExternalStore } = await import("react");
  const listeners = new Set<() => void>();
  const replaceState = window.history.replaceState.bind(window.history);
  window.history.replaceState = (...args) => {
    replaceState(...args);
    listeners.forEach((listener) => listener());
  };
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  return {
    ...(await importOriginal<typeof import("next/navigation")>()),
    useSearchParams: () => {
      const search = useSyncExternalStore(subscribe, () => window.location.search);
      return useMemo(() => new URLSearchParams(search), [search]);
    },
  };
});

// RTL unmounts automatically only when Vitest globals are enabled; they are not.
afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});
