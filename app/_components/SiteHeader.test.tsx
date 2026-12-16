import { expect, test } from "vitest";
import { render, screen, within } from "@testing-library/react";
import SiteHeader from "./SiteHeader";

function desktopNav() {
  render(<SiteHeader />);
  // The mobile panel is hidden while closed, so only the desktop nav is exposed.
  return within(screen.getByRole("navigation", { name: "Main" }));
}

test("links the name to the home page", () => {
  render(<SiteHeader />);
  expect(
    screen.getByRole("link", { name: "Leonid Belikov" }).getAttribute("href"),
  ).toBe("/");
});

test("links Services, About and Contact", () => {
  const nav = desktopNav();
  expect(nav.getByRole("link", { name: "Services" }).getAttribute("href")).toBe(
    "/services",
  );
  expect(nav.getByRole("link", { name: "About" }).getAttribute("href")).toBe(
    "/about",
  );
  expect(nav.getByRole("link", { name: "Contact" }).getAttribute("href")).toBe(
    "#contact",
  );
});

test("has no view switch unless one is passed", () => {
  render(<SiteHeader />);
  expect(screen.queryByRole("group", { name: /view mode/i })).toBeNull();
});

test("shows the view switch passed by the page", () => {
  render(<SiteHeader viewSwitch={<div role="group" aria-label="View mode" />} />);
  expect(screen.getByRole("group", { name: "View mode" })).toBeDefined();
});

test.each([
  ["without a view switch", undefined],
  ["with a view switch", <div key="switch" />],
])("is sticky and holds the mobile menu edge to edge %s", (_, viewSwitch) => {
  const { container } = render(<SiteHeader viewSwitch={viewSwitch} />);
  expect(screen.getByRole("banner").classList.contains("sticky")).toBe(true);
  const menu = container.querySelector("#mobile-menu")!;
  expect(menu.classList.contains("inset-x-0")).toBe(true);
  // The menu is placed against the header itself, not a padded row inside it.
  expect(menu.closest(".relative, .sticky")?.tagName).toBe("HEADER");
});

test("marks Products as disabled with a Soon badge, not a real link", () => {
  const products = desktopNav().getByRole("link", { name: "Products Soon" });
  expect(products.tagName).toBe("SPAN");
  expect(products.hasAttribute("href")).toBe(false);
  expect(products.getAttribute("aria-disabled")).toBe("true");
});
