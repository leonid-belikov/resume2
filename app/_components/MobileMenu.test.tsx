import { expect, test } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import MobileMenu from "./MobileMenu";

function setup() {
  render(<MobileMenu />);
  return screen.getByRole("button", { name: "Open menu" });
}

test("toggles the panel and aria-expanded", () => {
  const button = setup();
  expect(button.getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryByRole("navigation")).toBeNull();

  fireEvent.click(button);
  expect(button.getAttribute("aria-expanded")).toBe("true");
  expect(button.getAttribute("aria-label")).toBe("Close menu");
  expect(screen.getByRole("navigation", { name: "Main" })).toBeDefined();

  fireEvent.click(button);
  expect(button.getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryByRole("navigation")).toBeNull();
});

test("closes on Escape and returns focus to the button", () => {
  const button = setup();
  fireEvent.click(button);
  fireEvent.keyDown(document, { key: "Escape" });
  expect(button.getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(button);
});

test("closes when an item is followed", () => {
  const button = setup();
  fireEvent.click(button);
  fireEvent.click(screen.getByRole("link", { name: "Contact" }));
  expect(button.getAttribute("aria-expanded")).toBe("false");
});

test("holds the same items, Products disabled", () => {
  fireEvent.click(setup());
  expect(screen.getByRole("link", { name: "Services" }).getAttribute("href")).toBe(
    "/services",
  );
  expect(screen.getByRole("link", { name: "About" }).getAttribute("href")).toBe(
    "/about",
  );
  expect(
    screen
      .getByRole("link", { name: "Products Soon" })
      .getAttribute("aria-disabled"),
  ).toBe("true");
});
