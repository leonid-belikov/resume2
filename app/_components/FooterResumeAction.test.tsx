import { afterEach, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { usePathname } from "next/navigation";
import { resumeHref } from "../_content/resume";
import FooterResumeAction from "./FooterResumeAction";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));

afterEach(() => {
  vi.mocked(usePathname).mockReset();
});

test("links to the resume on /about", () => {
  vi.mocked(usePathname).mockReturnValue("/about");
  render(<FooterResumeAction />);
  expect(
    screen.getByRole("link", { name: "Download resume" }).getAttribute("href"),
  ).toBe(resumeHref);
});

test.each(["/", "/services"])("renders nothing on %s", (path) => {
  vi.mocked(usePathname).mockReturnValue(path);
  const { container } = render(<FooterResumeAction />);
  expect(container.innerHTML).toBe("");
});
