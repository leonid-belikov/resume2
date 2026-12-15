import Link from "next/link";
import type { ReactNode } from "react";
import MobileMenu from "./MobileMenu";
import ProductsSoon from "./ProductsSoon";

/** With `viewSwitch` (on /about) the header is sticky and spans the full width. */
export default function SiteHeader({ viewSwitch }: { viewSwitch?: ReactNode }) {
  const name = (
    <Link
      href="/"
      className="font-serif text-lead font-medium text-ink no-underline"
    >
      Leonid Belikov
    </Link>
  );
  const nav = (
    <nav
      aria-label="Main"
      className="hidden items-center gap-6 text-ui md:flex"
    >
      <Link href="/services" className="inline-flex min-h-11 items-center">
        Services
      </Link>
      <ProductsSoon className="inline-flex items-center gap-1.5" />
      <Link href="/about" className="inline-flex min-h-11 items-center">
        About
      </Link>
      <a
        href="#contact"
        className="inline-flex min-h-11 items-center rounded-full bg-ink px-[18px] text-paper no-underline"
      >
        Contact
      </a>
    </nav>
  );

  if (!viewSwitch) {
    return (
      <header className="relative flex items-center justify-between gap-3 py-2.5 md:gap-4 md:py-5">
        {name}
        {nav}
        <MobileMenu />
      </header>
    );
  }
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/94 backdrop-blur-sm">
      {/* The switch makes this row 8px taller than the standard header's, so the padding is 4px
          smaller on each side: the header must not move when navigating between pages. */}
      <div className="page-container flex items-center justify-between gap-2 py-1.5 md:gap-4 md:py-4">
        {/* Below md the switch sits at the right, next to the menu button. */}
        <div className="flex flex-1 items-center justify-between gap-3 md:flex-none md:justify-start md:gap-5">
          {name}
          {viewSwitch}
        </div>
        {nav}
        <MobileMenu fullWidthHeader />
      </div>
    </header>
  );
}
