import { afterEach, describe, expect, it, vi } from "vitest";
import { jobTitle } from "../_content/role";
import { keywords, pageSeo } from "../_content/seo";
import { siteMetadata } from "./siteMetadata";

describe("siteMetadata", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it.each(["test", undefined])("blocks indexing when SITE_ENV is %s", (value) => {
    vi.stubEnv("SITE_ENV", value);
    expect(siteMetadata().robots).toEqual({ index: false, follow: false });
  });

  it("allows indexing in production", () => {
    vi.stubEnv("SITE_ENV", "production");
    expect(siteMetadata().robots).toBeUndefined();
  });

  it("has the job title in every page title", () => {
    expect(siteMetadata().title).toEqual({
      default: expect.stringContaining(jobTitle),
      template: expect.stringContaining(jobTitle),
    });
  });
});

describe("pageSeo", () => {
  it.each(["home", "about"] as const)(
    "names every keyword in the %s description",
    (page) => {
      for (const keyword of keywords) {
        expect(pageSeo[page].description).toContain(keyword);
      }
    },
  );
});
