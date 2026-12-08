import type { ReactNode } from "react";

const socialClass = "inline-flex min-h-11 items-center";

export default function SiteFooter({ action }: { action?: ReactNode }) {
  return (
    <footer id="contact" className="border-t border-line bg-surface-muted">
      <div className="mx-auto flex max-w-content flex-col gap-10 px-[clamp(20px,5vw,64px)] pt-12 pb-10 md:gap-16 md:pt-16 md:pb-12">
        <div className="flex flex-col gap-3.5">
          <h2 className="font-serif text-h2 font-medium text-ink">
            Get in touch
          </h2>
          <div className="flex min-h-11 items-center">
            <a href="mailto:belikov.webdev@gmail.com" className="text-lead text-ink">
              belikov.webdev@gmail.com
            </a>
          </div>
          <div className="flex flex-wrap justify-between gap-x-6 text-ui md:justify-start">
            <a href="https://www.linkedin.com/in/belikov-frontend" className={socialClass}>
              LinkedIn
            </a>
            <a href="https://github.com/leonid-belikov" className={socialClass}>
              GitHub
            </a>
            <a href="https://t.me/belikov_LL" className={socialClass}>
              Telegram
            </a>
          </div>
          {action}
        </div>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line pt-5 text-label text-ink-muted">
          <p>© 2026 Leonid Belikov</p>
          <p>Belgrade, Serbia</p>
        </div>
      </div>
    </footer>
  );
}
