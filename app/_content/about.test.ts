import { expect, test } from "vitest";
import {
  aboutHero,
  highlights,
  skillGroups,
  summaryParagraphs,
  type ViewItem,
} from "./about";

const sections: Record<string, ViewItem[]> = {
  hero: Object.values(aboutHero),
  summary: summaryParagraphs,
  skills: [...skillGroups, ...skillGroups.flatMap((g) => g.skills)],
  highlights,
};

test.each(Object.entries(sections))(
  "%s has an item shown outside the now view",
  (_, items) => {
    expect(items.some((item) => item.view !== "now")).toBe(true);
  },
);

test("every covered highlight is a before card", () => {
  for (const { covers } of highlights) {
    if (!covers) continue;
    expect(highlights.find((h) => h.id === covers)?.view).toBe("before");
  }
});
