import { expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "./page";

test("renders the hero and the engagement formats", () => {
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  render(<Home />);
  expect(screen.getByRole("heading", { level: 1 })).toBeDefined();
  expect(
    screen.getByRole("navigation", { name: "Engagement formats" }),
  ).toBeDefined();
  vi.unstubAllGlobals();
});
