import { expect, test } from "vitest";
import { render, screen, within } from "@testing-library/react";
import FormatCards from "./FormatCards";

test("links each format to its Services section", () => {
  render(<FormatCards />);
  const nav = within(screen.getByRole("navigation", { name: "Engagement formats" }));
  const hrefs = nav.getAllByRole("link").map((link) => link.getAttribute("href"));
  expect(hrefs).toEqual([
    "/services#one-off",
    "/services#short-term",
    "/services#long-term",
    "/services#consulting",
  ]);
});
