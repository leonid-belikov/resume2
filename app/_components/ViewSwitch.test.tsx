import { expect, test } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ViewSwitch from "./ViewSwitch";

function links() {
  return {
    before: screen.getByRole("link", { name: "Before" }),
    now: screen.getByRole("link", { name: "Now" }),
  };
}

test("links each mode to its URL, so it works without JS", () => {
  render(<ViewSwitch />);
  expect(links().before.getAttribute("href")).toBe("/about?view=before");
  expect(links().now.getAttribute("href")).toBe("/about");
});

test("marks the active mode from the URL", () => {
  window.history.replaceState(null, "", "/about?view=before");
  render(<ViewSwitch />);
  expect(links().before.getAttribute("aria-current")).toBe("true");
  expect(links().now.hasAttribute("aria-current")).toBe(false);
});

test("a click moves the active mode and replaces the URL", () => {
  window.history.replaceState(null, "", "/about");
  render(<ViewSwitch />);
  expect(links().now.getAttribute("aria-current")).toBe("true");
  const length = window.history.length;
  fireEvent.click(links().before);
  expect(window.location.pathname + window.location.search).toBe(
    "/about?view=before",
  );
  expect(window.history.length).toBe(length);
  expect(links().before.getAttribute("aria-current")).toBe("true");
  expect(links().now.hasAttribute("aria-current")).toBe(false);
});

test("leaves modified clicks, such as open in a new tab, to the browser", () => {
  window.history.replaceState(null, "", "/about");
  render(<ViewSwitch />);
  expect(fireEvent.click(links().before, { ctrlKey: true })).toBe(true);
  expect(window.location.search).toBe("");
});
