import { afterEach, expect, test, vi } from "vitest";
import robots from "./robots";

afterEach(() => {
  vi.unstubAllEnvs();
});

test.each([
  ["production", "https://leonidbelikov.com/sitemap.xml"],
  ["test", undefined],
  [undefined, undefined],
])("SITE_ENV %s: crawling is allowed, sitemap is %s", (value, sitemap) => {
  vi.stubEnv("SITE_ENV", value);
  expect(robots()).toEqual({ rules: { userAgent: "*", allow: "/" }, sitemap });
});
