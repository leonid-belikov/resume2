"use client";

import { usePathname } from "next/navigation";
import { resumeHref } from "../_content/resume";

// The footer lives in the root layout; only /about offers the resume there.
export default function FooterResumeAction() {
  if (usePathname() !== "/about") return null;
  return (
    <a
      href={resumeHref}
      className="inline-flex min-h-11 w-full max-w-100 items-center justify-center rounded-full bg-ink px-[22px] text-ui font-medium text-paper no-underline hover:text-paper md:w-auto"
    >
      Download resume
    </a>
  );
}
