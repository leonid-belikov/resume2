"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ProductsSoon from "./ProductsSoon";

const itemClass =
  "flex min-h-13 items-center border-b border-line text-ink no-underline";

/** The panel reaches the screen edges: a header inside the page column needs an offset for that, a full-width one doesn't. */
export default function MobileMenu({
  fullWidthHeader = false,
}: {
  fullWidthHeader?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink"
      >
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d={open ? "M5 5l10 10M15 5L5 15" : "M3 6h14M3 10h14M3 14h14"} />
        </svg>
      </button>
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className={`absolute top-full z-20 border-b border-line bg-paper px-5 pt-1 pb-6 text-lead shadow-[0_12px_24px_color-mix(in_srgb,var(--color-ink)_8%,transparent)] ${
          fullWidthHeader ? "inset-x-0" : "inset-x-[-20px]"
        }`}
      >
        <Link href="/services" onClick={close} className={itemClass}>
          Services
        </Link>
        <ProductsSoon className="flex min-h-13 items-center gap-2 border-b border-line" />
        <Link href="/about" onClick={close} className={itemClass}>
          About
        </Link>
        <a
          href="#contact"
          onClick={close}
          className="mx-auto mt-5 flex min-h-12 w-full max-w-100 items-center justify-center rounded-full bg-ink text-ui text-paper no-underline"
        >
          Contact
        </a>
      </nav>
    </div>
  );
}
