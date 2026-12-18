import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { act, fireEvent, render } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import type { ViewMode } from "../_content/about";
import { portraitImages } from "../_content/portrait";
import { createPortraitRenderer } from "./createPortraitRenderer";
import Portrait from "./Portrait";

vi.mock("./createPortraitRenderer", () => ({ createPortraitRenderer: vi.fn() }));

// Longer than the transition.
const AFTER_MS = 3000;
const draw = vi.fn<(progress: number) => void>();
const dispose = vi.fn();
const getContext = vi.fn();
const decode = vi.fn();

function setReducedMotion(reduce: boolean) {
  vi.stubGlobal("matchMedia", () => ({
    matches: reduce,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

beforeEach(() => {
  vi.useFakeTimers();
  setReducedMotion(false);
  getContext.mockReturnValue({});
  decode.mockResolvedValue(undefined);
  vi.mocked(createPortraitRenderer).mockReturnValue({ draw, dispose });
  HTMLCanvasElement.prototype.getContext = getContext;
  // jsdom does not implement decode.
  HTMLImageElement.prototype.decode = decode;
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

function image(mode: ViewMode) {
  return document.querySelector(`img[src="${portraitImages[mode].src}"]`)!;
}

function canvas() {
  return document.querySelector("canvas")!;
}

function expectVisible(expected: ViewMode | "canvas") {
  const layers = { before: image("before"), now: image("now"), canvas: canvas() };
  for (const [name, el] of Object.entries(layers)) {
    expect(el.classList.contains("opacity-100"), name).toBe(name === expected);
  }
}

// Lets the images decode and the timers run.
async function advance(ms: number) {
  await act(() => vi.advanceTimersByTimeAsync(ms));
}

test.each<ViewMode>(["before", "now"])("shows the %s image with its alt text", async (view) => {
  render(<Portrait view={view} />);
  await advance(AFTER_MS);
  const { src, src2x, alt } = portraitImages[view];
  expectVisible(view);
  expect(image(view).getAttribute("alt")).toBe(alt);
  expect(image(view).getAttribute("srcset")).toBe(`${src} 1x, ${src2x} 2x`);

  const other = image(view === "now" ? "before" : "now");
  expect(other.getAttribute("alt")).toBe("");
  expect(other.getAttribute("aria-hidden")).toBe("true");
  expect(canvas().getAttribute("aria-hidden")).toBe("true");
});

test("server HTML has the resting image with alt text", () => {
  const container = document.createElement("div");
  container.innerHTML = renderToString(<Portrait view="now" current="before" />);
  const resting = container.querySelector(`img[src="${portraitImages.now.src}"]`)!;
  expect(resting.getAttribute("alt")).toBe(portraitImages.now.alt);
  // The start image is on screen, except without JS or with reduced motion.
  expect(resting.classList.contains("opacity-0")).toBe(true);
  expect(resting.classList.contains("noscript:opacity-100")).toBe(true);
  expect(resting.classList.contains("motion-reduce:opacity-100")).toBe(true);
});

test("draws nothing while the image does not change", async () => {
  render(<Portrait view="now" />);
  await advance(AFTER_MS);
  expect(createPortraitRenderer).toHaveBeenCalled();
  expect(draw).not.toHaveBeenCalled();
});

test("plays the transition in both directions and then stops drawing", async () => {
  const { rerender } = render(<Portrait view="before" />);
  await advance(100);

  for (const [view, end] of [["now", 1], ["before", 0]] as const) {
    rerender(<Portrait view={view} />);
    await advance(500);
    expectVisible("canvas");
    await advance(AFTER_MS);
    expectVisible(view);
    expect(draw).toHaveBeenLastCalledWith(end);

    draw.mockClear();
    await advance(AFTER_MS);
    expect(draw).not.toHaveBeenCalled();
  }
});

test("starts from `current` and ends on `view`, keeping the alt text", async () => {
  const { rerender } = render(<Portrait view="now" current="before" />);
  await advance(AFTER_MS);
  expectVisible("before");
  expect(draw).not.toHaveBeenCalled();

  rerender(<Portrait view="now" current="now" />);
  await advance(500);
  expectVisible("canvas");
  expect(image("now").getAttribute("alt")).toBe(portraitImages.now.alt);
  await advance(AFTER_MS);
  expectVisible("now");
});

test("waits for the images when the change comes before they load", async () => {
  let finish = () => {};
  decode.mockReturnValue(new Promise<void>((resolve) => (finish = resolve)));
  const { rerender } = render(<Portrait view="now" current="before" />);
  rerender(<Portrait view="now" current="now" />);
  await advance(AFTER_MS);
  expectVisible("before");

  finish();
  // React commits the loaded state when act ends; only then can the frames run.
  await advance(0);
  await advance(AFTER_MS);
  expectVisible("now");
  expect(draw).toHaveBeenLastCalledWith(1);
});

test("reverses from the current point when switched mid-transition", async () => {
  const { rerender } = render(<Portrait view="before" />);
  await advance(100);
  rerender(<Portrait view="now" />);
  await advance(500);
  const reached = draw.mock.lastCall![0];
  expect(reached).toBeGreaterThan(0);
  expect(reached).toBeLessThan(1);

  draw.mockClear();
  rerender(<Portrait view="before" />);
  await advance(AFTER_MS);
  const frames = draw.mock.calls.map(([progress]) => progress);
  expect(frames[0]).toBeLessThan(reached);
  expect(frames[0]).toBeGreaterThan(reached - 0.1);
  expect(frames.at(-1)).toBe(0);
  expectVisible("before");
});

test("shows the resting image without WebGL under reduced motion", async () => {
  setReducedMotion(true);
  const { rerender } = render(<Portrait view="now" current="before" />);
  await advance(AFTER_MS);
  expectVisible("now");

  rerender(<Portrait view="before" />);
  await advance(AFTER_MS);
  expectVisible("before");
  expect(getContext).not.toHaveBeenCalled();
  expect(draw).not.toHaveBeenCalled();
});

test.each<[string, () => void]>([
  ["WebGL2 is not available", () => getContext.mockReturnValue(null)],
  ["an image does not load", () => decode.mockRejectedValue(new Error("load"))],
  [
    "the shader does not compile",
    () =>
      vi.mocked(createPortraitRenderer).mockImplementation(() => {
        throw new Error("shader");
      }),
  ],
])("shows the resting image when %s", async (_, breakIt) => {
  breakIt();
  const { rerender } = render(<Portrait view="now" current="before" />);
  await advance(0);
  expectVisible("now");

  rerender(<Portrait view="before" />);
  await advance(AFTER_MS);
  expectVisible("before");
  expect(draw).not.toHaveBeenCalled();
});

test("shows the resting image when the context is lost mid-transition", async () => {
  const { rerender } = render(<Portrait view="before" />);
  await advance(100);
  rerender(<Portrait view="now" />);
  await advance(500);
  expectVisible("canvas");

  fireEvent(canvas(), new Event("webglcontextlost"));
  expectVisible("now");
  draw.mockClear();
  await advance(AFTER_MS);
  expect(draw).not.toHaveBeenCalled();
});
