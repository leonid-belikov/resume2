import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import Hero from "./Hero";

const LINK_TEXT = "See how my work changed: before / now";

vi.mock("./Portrait", () => ({
  default: ({ view, current }: { view: string; current: string }) => (
    <div data-testid="portrait" data-view={view} data-current={current} />
  ),
}));

function portrait() {
  return screen.getByTestId("portrait").dataset;
}

function mockReducedMotion(reduce: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: reduce && query === "(prefers-reduced-motion: reduce)",
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
}

function rotator() {
  return screen.getByRole("heading", { level: 1 }).querySelector("[data-phase]")!;
}

function aboutLink() {
  return screen.getByRole("link", { name: LINK_TEXT });
}

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

test("exposes only the final headline to assistive tech", () => {
  mockReducedMotion(false);
  render(<Hero />);
  expect(
    screen.getByRole("heading", {
      level: 1,
      name: "Eight years of web development. Now leading agents.",
    }),
  ).toBeDefined();
  for (const word of ["shaping ideas.", "approving plans.", "reviewing code."]) {
    expect(screen.getByText(word).getAttribute("aria-hidden")).toBe("true");
  }
});

test("links to /about with the full text before typing starts", () => {
  mockReducedMotion(false);
  render(<Hero />);
  expect(aboutLink().getAttribute("href")).toBe("/about");
  expect(aboutLink().textContent).toContain(LINK_TEXT);
});

test("rotates the ending, types the link, then marks it", () => {
  mockReducedMotion(false);
  render(<Hero />);
  expect(rotator().getAttribute("data-phase")).toBe("0");

  act(() => vi.advanceTimersByTime(1200));
  expect(rotator().getAttribute("data-phase")).toBe("1");

  act(() => vi.advanceTimersByTime(2400));
  expect(rotator().getAttribute("data-phase")).toBe("3");
  expect(aboutLink().getAttribute("data-marked")).toBe("false");

  act(() => vi.advanceTimersByTime(700 + 38 * LINK_TEXT.length + 300));
  expect(aboutLink().getAttribute("data-marked")).toBe("true");
});

test("turns the portrait into `now` together with the final headline", () => {
  mockReducedMotion(false);
  render(<Hero />);
  expect(portrait().view).toBe("now");
  act(() => vi.advanceTimersByTime(3599));
  expect(portrait().current).toBe("before");
  act(() => vi.advanceTimersByTime(1));
  expect(rotator().getAttribute("data-phase")).toBe("3");
  expect(portrait().current).toBe("now");
});

test("shows the final state at once under reduced motion", () => {
  mockReducedMotion(true);
  render(<Hero />);
  expect(rotator().getAttribute("data-phase")).toBe("3");
  expect(aboutLink().getAttribute("data-marked")).toBe("true");
  expect(aboutLink().textContent).toBe(LINK_TEXT + LINK_TEXT);
});
