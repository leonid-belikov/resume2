import Link from "next/link";
import MobileMenu from "./MobileMenu";
import ProductsSoon from "./ProductsSoon";

export default function SiteHeader() {
  return (
    <header className="relative flex items-center justify-between gap-3 py-2.5 md:gap-4 md:py-5">
      <Link
        href="/"
        className="font-serif text-lead font-medium text-ink no-underline"
      >
        Leonid Belikov
      </Link>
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
      <MobileMenu />
    </header>
  );
}
