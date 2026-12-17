import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import {
  aboutHero,
  highlights,
  isShown,
  skillGroups,
  summaryParagraphs,
  type ViewMode,
} from "../_content/about";
import { portraitImages } from "../_content/portrait";
import { resumeHref } from "../_content/resume";
import About from "./page";

vi.mock("next/server", () => ({ connection: async () => {} }));

// Reduced motion keeps the portrait static: jsdom has no WebGL.
beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

// The page itself is async; everything it renders is not, so its result renders in jsdom.
async function renderAbout(url = "/about") {
  window.history.replaceState(null, "", url);
  render(await About());
}

const hidden = "[aria-hidden='true'], [inert]";

// Text nodes the user and assistive tech can reach.
function accessibleText(text: string, exact = true) {
  return screen
    // The default normalizer turns non-breaking spaces in the DOM into spaces.
    .queryAllByText(text.replace(/\s+/g, " "), { exact })
    .filter((el) => !el.closest(hidden));
}

function expectView(mode: ViewMode) {
  const items = [
    ...Object.values(aboutHero),
    ...summaryParagraphs,
    ...skillGroups.flatMap((g) => g.skills).map((s) => ({ ...s, text: s.name })),
  ];
  for (const item of items) {
    expect(accessibleText(item.text).length > 0, item.text).toBe(
      isShown(item, mode),
    );
  }
  for (const group of skillGroups) {
    expect(accessibleText(group.name).length > 0, group.name).toBe(true);
  }
  for (const card of highlights) {
    expect(
      screen.queryByRole("heading", { level: 3, name: card.title }) !== null,
      card.title,
    ).toBe(isShown(card, mode));
    // A body may be followed by a link in the same paragraph.
    expect(accessibleText(card.body, false).length > 0, card.title).toBe(
      isShown(card, mode),
    );
  }
  expect(screen.getByRole("img").getAttribute("alt")).toBe(
    portraitImages[mode].alt,
  );
}

test.each<[string, ViewMode]>([
  ["/about", "now"],
  ["/about?view=now", "now"],
  ["/about?view=foo", "now"],
  ["/about?view=before", "before"],
])("%s renders the %s view", async (url, mode) => {
  await renderAbout(url);
  expectView(mode);
  expect(
    screen.getByRole("link", { current: true }).textContent?.toLowerCase(),
  ).toBe(mode);
});

test("keeps inactive items in place but hidden from assistive tech and focus", async () => {
  await renderAbout("/about?view=before");
  const inactive = document.querySelectorAll("[data-inactive]");
  expect(inactive.length).toBeGreaterThan(0);
  for (const el of inactive) {
    expect(el.getAttribute("aria-hidden")).toBe("true");
    expect(el.hasAttribute("inert")).toBe(true);
  }
  for (const { link } of highlights) {
    if (!link) continue;
    expect(
      screen.getByRole("link", { name: link.label, hidden: true }).closest("[inert]"),
    ).not.toBeNull();
  }
});

test("keeps a covered before card beneath its sticker, hidden from assistive tech", async () => {
  await renderAbout("/about");
  for (const sticker of highlights.filter((h) => h.covers)) {
    const covered = highlights.find((h) => h.id === sticker.covers)!;
    const underlay = screen
      .getByRole("heading", { level: 3, name: covered.title, hidden: true })
      .closest("[aria-hidden='true']");
    expect(underlay).not.toBeNull();
    expect(underlay!.hasAttribute("inert")).toBe(true);
    const slot = underlay!.parentElement!;
    expect(
      within(slot).getByRole("heading", { level: 3, name: sticker.title }),
    ).toBeDefined();
  }
});

test("shows a covered before card without its sticker in the before view", async () => {
  await renderAbout("/about?view=before");
  for (const sticker of highlights.filter((h) => h.covers)) {
    const covered = highlights.find((h) => h.id === sticker.covers)!;
    const card = screen.getByRole("heading", { level: 3, name: covered.title });
    expect(card.closest(hidden)).toBeNull();
    const stickerHeading = screen.getByRole("heading", {
      level: 3,
      name: sticker.title,
      hidden: true,
    });
    expect(stickerHeading.closest("[data-inactive]")).not.toBeNull();
  }
});

test("the switch changes the view in place and updates the URL", async () => {
  const fetchSpy = vi.spyOn(globalThis, "fetch");
  await renderAbout("/about");
  const view = within(
    screen.getByRole("group", { name: "View mode: before or now with AI" }),
  );

  // fireEvent returns false when the default action (navigation) was prevented.
  expect(fireEvent.click(view.getByRole("link", { name: "Before" }))).toBe(false);
  expect(window.location.pathname + window.location.search).toBe(
    "/about?view=before",
  );
  expectView("before");

  expect(fireEvent.click(view.getByRole("link", { name: "Now" }))).toBe(false);
  expect(window.location.pathname + window.location.search).toBe("/about");
  expectView("now");

  expect(fetchSpy).not.toHaveBeenCalled();
  fetchSpy.mockRestore();
});

test("links the hero Download resume button to the PDF", async () => {
  await renderAbout();
  expect(
    screen.getByRole("link", { name: "Download resume" }).getAttribute("href"),
  ).toBe(resumeHref);
});

test("links the Agentic SDLC sticker to the repo", async () => {
  await renderAbout();
  for (const { link } of highlights) {
    if (!link) continue;
    expect(
      screen.getByRole("link", { name: link.label }).getAttribute("href"),
    ).toBe(link.href);
  }
});
