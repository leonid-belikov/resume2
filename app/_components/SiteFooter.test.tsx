import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { email, socialLinks } from "../_content/contacts";
import SiteFooter from "./SiteFooter";

test("links the email and every social profile", () => {
  render(<SiteFooter />);
  expect(screen.getByRole("link", { name: email }).getAttribute("href")).toBe(
    `mailto:${email}`,
  );
  for (const { label, href } of socialLinks) {
    expect(screen.getByRole("link", { name: label }).getAttribute("href")).toBe(
      href,
    );
  }
});

test("renders the optional action", () => {
  render(<SiteFooter action={<a href="/cv.pdf">Download resume</a>} />);
  expect(screen.getByRole("link", { name: "Download resume" })).toBeDefined();
});
