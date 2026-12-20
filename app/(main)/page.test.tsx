import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { socialLinks } from "../_content/contacts";
import { jobTitle } from "../_content/role";
import { keywords, siteUrl } from "../_content/seo";
import Home from "./page";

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

test("renders the hero and the engagement formats", () => {
  render(<Home />);
  expect(screen.getByRole("heading", { level: 1 })).toBeDefined();
  expect(
    screen.getByRole("navigation", { name: "Engagement formats" }),
  ).toBeDefined();
});

test("describes the person in JSON-LD", () => {
  const { container } = render(<Home />);
  const script = container.querySelector("script[type='application/ld+json']");
  expect(JSON.parse(script!.textContent!)).toEqual({
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Leonid Belikov",
    jobTitle,
    url: siteUrl,
    knowsAbout: keywords,
    sameAs: socialLinks.map(({ href }) => href),
  });
});
