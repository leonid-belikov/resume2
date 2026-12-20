import { expect, test } from "vitest";
import sitemap from "./sitemap";

test("lists every page with its production URL", () => {
  expect(sitemap().map(({ url }) => url)).toEqual([
    "https://leonidbelikov.com/",
    "https://leonidbelikov.com/services",
    "https://leonidbelikov.com/about",
  ]);
});
