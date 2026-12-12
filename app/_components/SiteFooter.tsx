import type { ReactNode } from "react";
import { email, socialLinks } from "../_content/contacts";

export default function SiteFooter({ action }: { action?: ReactNode }) {
  return (
    <footer id="contact" className="border-t border-line bg-surface-muted">
      <div className="mx-auto flex max-w-content flex-col gap-10 px-[clamp(20px,5vw,64px)] pt-12 pb-10 md:gap-16 md:pt-16 md:pb-12">
        <div className="flex flex-col gap-3.5">
          <h2 className="font-serif text-h2 font-medium text-ink">
            Get in touch
          </h2>
          <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-5">
            <a href={`mailto:${email}`} className="text-lead text-ink">
              {email}
            </a>
            {action}
          </div>
          <div className="flex flex-wrap justify-between gap-x-6 text-ui md:justify-start">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="inline-flex min-h-11 items-center"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line pt-5 text-label text-ink-muted">
          <p>© 2026 Leonid Belikov</p>
          <p>Belgrade, Serbia</p>
        </div>
      </div>
    </footer>
  );
}
