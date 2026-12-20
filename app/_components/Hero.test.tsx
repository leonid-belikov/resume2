import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { portraitImages } from "../_content/portrait";
import { roleTitle } from "../_content/role";
import { createPortraitRenderer } from "./createPortraitRenderer";
import Hero from "./Hero";

const LINK_TEXT = "See how my work changed: before / now";

// jsdom has no WebGL and does not decode images.
vi.mock("./createPortraitRenderer", () => ({ createPortraitRenderer: vi.fn() }));
const decode = vi.fn();

// The portrait layer on screen: an image or the canvas during the transition.
function visiblePortrait() {
  const layers = {
    before: document.querySelector(`img[src="${portraitImages.before.src}"]`),
    now: document.querySelector(`img[src="${portraitImages.now.src}"]`),
    canvas: document.querySelector("canvas"),
  };
  return Object.entries(layers)
    .filter(([, el]) => el!.classList.contains("opacity-100"))
    .map(([name]) => name);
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
  HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue({});
  // Images never finish loading unless a test lets them, so the other tests
  // see no portrait state updates.
  decode.mockReturnValue(new Promise(() => {}));
  HTMLImageElement.prototype.decode = decode;
  vi.mocked(createPortraitRenderer).mockReturnValue({ draw: vi.fn(), dispose: vi.fn() });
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

test("names the role in the subtitle", () => {
  mockReducedMotion(false);
  render(<Hero />);
  // The default normalizer turns non-breaking spaces in the DOM into spaces.
  const role = roleTitle.replace(/\s+/g, " ");
  expect(screen.getByText(role, { exact: false }).tagName).toBe("P");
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

test("turns the portrait into `now` together with the final headline", async () => {
  mockReducedMotion(false);
  decode.mockResolvedValue(undefined);
  render(<Hero />);
  await act(() => vi.advanceTimersByTimeAsync(3599));
  expect(visiblePortrait()).toEqual(["before"]);

  // React commits the final phase when act ends; only then can the frames run.
  await act(() => vi.advanceTimersByTimeAsync(1));
  expect(rotator().getAttribute("data-phase")).toBe("3");
  await act(() => vi.advanceTimersByTimeAsync(100));
  expect(visiblePortrait()).toEqual(["canvas"]);

  await act(() => vi.advanceTimersByTimeAsync(1000));
  expect(visiblePortrait()).toEqual(["now"]);
});

test("shows the final state at once under reduced motion", () => {
  mockReducedMotion(true);
  render(<Hero />);
  expect(rotator().getAttribute("data-phase")).toBe("3");
  expect(aboutLink().getAttribute("data-marked")).toBe("true");
  expect(aboutLink().textContent).toBe(LINK_TEXT + LINK_TEXT);
  expect(visiblePortrait()).toEqual(["now"]);
});
