import Link from "next/link";
import type { ReactNode } from "react";
import MobileMenu from "./MobileMenu";
import ProductsSoon from "./ProductsSoon";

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

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/94 backdrop-blur-sm">
      {/* The height is fixed, not set by the content: the view switch is taller than the rest,
          and the header must not move when navigating between pages. */}
      <div className="page-container flex h-16 items-center justify-between gap-2 md:h-21 md:gap-4">
        {/* Below md the switch sits at the right, next to the menu button. */}
        <div className="flex flex-1 items-center justify-between gap-3 md:flex-none md:justify-start md:gap-5">
          {name}
          {viewSwitch}
        </div>
        {nav}
        <MobileMenu />
      </div>
    </header>
  );
}
