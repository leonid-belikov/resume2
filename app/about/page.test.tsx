import { expect, test } from "vitest";
import { render, screen, within } from "@testing-library/react";
import {
  aboutHero,
  highlights,
  isShown,
  skillGroups,
  summaryParagraphs,
} from "../_content/about";
import { resumeHref } from "../_content/resume";
import About from "./page";

const MODE = "now";

// Text nodes the user and assistive tech can reach: outside aria-hidden subtrees.
function accessibleText(text: string, exact = true) {
  return screen
    // The default normalizer turns non-breaking spaces in the DOM into spaces.
    .queryAllByText(text.replace(/\s+/g, " "), { exact })
    .filter((el) => !el.closest("[aria-hidden='true']"));
}

test("renders every both and now item and no before item", () => {
  render(<About />);
  const items = [
    ...Object.values(aboutHero).map((item) => ({
      ...item,
      text: "text" in item ? item.text : item.role,
    })),
    ...summaryParagraphs,
    ...skillGroups.map((g) => ({ ...g, text: g.name })),
    ...skillGroups.flatMap((g) => g.skills).map((s) => ({ ...s, text: s.name })),
  ];
  for (const item of items) {
    expect(accessibleText(item.text).length > 0, item.text).toBe(
      isShown(item, MODE),
    );
  }
  for (const card of highlights) {
    expect(
      screen.queryByRole("heading", { level: 3, name: card.title }) !== null,
      card.title,
    ).toBe(isShown(card, MODE));
    // A body may be followed by a link in the same paragraph.
    expect(accessibleText(card.body, false).length > 0, card.title).toBe(
      isShown(card, MODE),
    );
  }
});

test("keeps a covered before card beneath its sticker, hidden from assistive tech", () => {
  render(<About />);
  for (const sticker of highlights.filter((h) => h.covers && isShown(h, MODE))) {
    const covered = highlights.find((h) => h.id === sticker.covers)!;
    const underlay = screen.getByRole("heading", {
      level: 3,
      name: covered.title,
      hidden: true,
    }).closest("[aria-hidden='true']");
    expect(underlay).not.toBeNull();
    expect(underlay!.hasAttribute("inert")).toBe(true);
    const slot = underlay!.parentElement!;
    expect(
      within(slot).getByRole("heading", { level: 3, name: sticker.title }),
    ).toBeDefined();
  }
});

test("links the hero Download resume button to the PDF", () => {
  render(<About />);
  expect(
    screen.getByRole("link", { name: "Download resume" }).getAttribute("href"),
  ).toBe(resumeHref);
});

test("links the Agentic SDLC sticker to the repo", () => {
  render(<About />);
  for (const { link } of highlights) {
    if (!link) continue;
    expect(
      screen.getByRole("link", { name: link.label }).getAttribute("href"),
    ).toBe(link.href);
  }
});
