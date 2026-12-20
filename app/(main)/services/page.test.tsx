import { expect, test } from "vitest";
import { render, screen, within } from "@testing-library/react";
import {
  engagementFormats,
  formatCtaLabel,
  servicesCta,
  servicesIntro,
} from "../../_content/formats";
import Services from "./page";

test("has one H1 and the intro", () => {
  render(<Services />);
  const headings = screen.getAllByRole("heading", { level: 1 });
  expect(headings.map((h) => h.textContent)).toEqual([servicesIntro.title]);
  expect(screen.getByText(servicesIntro.text)).toBeDefined();
});

test("has an anchored section per format, in order", () => {
  render(<Services />);
  const sections = screen.getAllByRole("region");
  expect(sections.map((section) => section.id)).toEqual(
    engagementFormats.map(({ id }) => id),
  );
  const titles = screen.getAllByRole("heading", { level: 2 });
  expect(titles.map((h) => h.textContent)).toEqual(
    engagementFormats.map(({ title }) => title),
  );
});

test.each(engagementFormats)("shows the details of $title", (format) => {
  render(<Services />);
  const section = within(screen.getByRole("region", { name: format.title }));
  const block = (name: string) =>
    within(section.getByRole("heading", { level: 3, name }).parentElement!);

  const items = block("What's included").getAllByRole("listitem");
  expect(items.map((item) => item.textContent)).toEqual(format.included);
  expect(block("Timing and rhythm").getByText(format.timing)).toBeDefined();
  expect(block("How we start").getByText(format.start)).toBeDefined();
  expect(
    section.getByRole("link", { name: formatCtaLabel }).getAttribute("href"),
  ).toBe("#contact");
});

test("ends with the call to action, right above the footer", () => {
  render(<Services />);
  expect(screen.getByRole("main").lastElementChild?.textContent).toBe(
    `${servicesCta.question} ${servicesCta.answer}`,
  );
});
