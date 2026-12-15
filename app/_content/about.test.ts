import { expect, test } from "vitest";
import {
  aboutHero,
  highlights,
  parseViewMode,
  skillGroups,
  summaryParagraphs,
  type ViewItem,
} from "./about";

test.each([
  [null, "now"],
  ["", "now"],
  ["now", "now"],
  ["foo", "now"],
  ["BEFORE", "now"],
  ["before", "before"],
])("parseViewMode(%j) is %s", (value, mode) => {
  expect(parseViewMode(value)).toBe(mode);
});

const sections: Record<string, ViewItem[]> = {
  hero: Object.values(aboutHero),
  summary: summaryParagraphs,
  skills: skillGroups.flatMap((g) => g.skills),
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
