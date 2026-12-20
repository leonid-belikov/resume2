import { afterEach, describe, expect, it, vi } from "vitest";
import { isProductionSite } from "./siteEnv";

describe("isProductionSite", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it.each([
    ["production", true],
    ["test", false],
    [undefined, false],
  ])("SITE_ENV %s -> %s", (value, expected) => {
    vi.stubEnv("SITE_ENV", value);
    expect(isProductionSite()).toBe(expected);
  });
});
