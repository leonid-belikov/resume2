import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import SiteFooter from "./SiteFooter";

test("links the email and every social profile", () => {
  render(<SiteFooter />);
  expect(
    screen.getByRole("link", { name: "belikov.webdev@gmail.com" }).getAttribute("href"),
  ).toBe("mailto:belikov.webdev@gmail.com");
  for (const [name, href] of [
    ["LinkedIn", "https://www.linkedin.com/in/belikov-frontend"],
    ["GitHub", "https://github.com/leonid-belikov"],
    ["Telegram", "https://t.me/belikov_LL"],
  ]) {
    expect(screen.getByRole("link", { name }).getAttribute("href")).toBe(href);
  }
});

test("renders the optional action", () => {
  render(<SiteFooter action={<a href="/cv.pdf">Download resume</a>} />);
  expect(screen.getByRole("link", { name: "Download resume" })).toBeDefined();
});
