"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import ArrowIcon from "./ArrowIcon";

const ROTATING = ["shaping ideas.", "approving plans.", "reviewing code."];
const FINAL = "leading agents.";
const FINAL_PHASE = ROTATING.length;
const LINK_TEXT = "See how my work changed: before / now";
const HOLD_MS = 1200;
const TYPE_DELAY_MS = 700;
const TYPE_STEP_MS = 38;
const MARK_DELAY_MS = 300;

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

// Classes for a rotating word in slot `i` while `phase` is shown.
function slotClass(i: number, phase: number) {
  if (i === phase) return "translate-y-0 opacity-100";
  return i < phase ? "translate-y-full opacity-0" : "-translate-y-full opacity-0";
}

const wordTransition =
  "whitespace-nowrap pt-[0.08em] pb-[0.16em] transition-[translate,opacity] duration-450 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none";

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState(0);
  const [count, setCount] = useState(0);
  const [marked, setMarked] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let typing: ReturnType<typeof setInterval> | undefined;
    for (let next = 1; next <= FINAL_PHASE; next++) {
      timers.push(setTimeout(() => setPhase(next), HOLD_MS * next));
    }
    timers.push(
      setTimeout(() => {
        let typed = 0;
        typing = setInterval(() => {
          typed += 1;
          setCount(typed);
          if (typed >= LINK_TEXT.length) {
            clearInterval(typing);
            timers.push(setTimeout(() => setMarked(true), MARK_DELAY_MS));
          }
        }, TYPE_STEP_MS);
      }, HOLD_MS * FINAL_PHASE + TYPE_DELAY_MS),
    );
    return () => {
      timers.forEach(clearTimeout);
      clearInterval(typing);
    };
  }, [reduced]);

  const shownPhase = reduced ? FINAL_PHASE : phase;
  const typed = reduced ? LINK_TEXT : LINK_TEXT.slice(0, count);
  const isMarked = reduced || marked;
  const layerOn = reduced || count > 0;

  // Reduced-motion `motion-reduce:` classes show the final state before hydration.
  return (
    <section className="grid grid-cols-1 [grid-template-areas:'portrait'_'text'_'link'] lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-x-12 lg:[grid-template-areas:'text_portrait'_'text_link']">
      <div className="mt-12 flex min-w-0 flex-col gap-5 [grid-area:text] lg:mt-0 lg:self-center">
        <h1 className="font-serif text-headline font-medium text-ink">
          Eight years of web development.{" "}
          <br />
          <span className="text-ai-accent">
            <em>Now</em>{" "}
            <span
              data-phase={shownPhase}
              className="relative mt-[-0.08em] mb-[-0.16em] inline-block align-bottom [clip-path:inset(0_-100vw_0_-0.2em)]"
            >
              {ROTATING.map((word, i) => (
                <span
                  key={word}
                  aria-hidden="true"
                  className={`absolute top-0 left-0 ${wordTransition} ${slotClass(i, shownPhase)} motion-reduce:opacity-0`}
                >
                  {word}
                </span>
              ))}
              <span
                className={`inline-block ${wordTransition} ${slotClass(FINAL_PHASE, shownPhase)} motion-reduce:translate-y-0 motion-reduce:opacity-100`}
              >
                {FINAL}
              </span>
            </span>
          </span>
        </h1>
        <p className="mt-1 max-w-140 text-body text-ink lg:mt-7">
          Web development and consulting, from a single fix to a long-term
          engagement.
        </p>
        <div className="mt-1 flex justify-center lg:justify-start">
          <a
            href="#contact"
            className="inline-flex min-h-11 w-full max-w-100 items-center justify-center rounded-full bg-ink px-[22px] text-ui text-paper no-underline lg:w-auto"
          >
            Discuss a project
          </a>
        </div>
      </div>

      <div className="flex justify-center [grid-area:portrait] lg:self-end">
        <div className="relative flex aspect-[4/5] w-full max-w-50 items-center justify-center rounded-media border border-line bg-placeholder lg:max-w-70">
          <span className="text-label text-ink-muted">[PORTRAIT]</span>
          <div
            aria-hidden="true"
            className={`absolute top-[16%] left-[20%] flex h-[26%] w-3/5 items-center justify-center gap-1.5 rounded-tile border-[1.5px] border-dashed border-ai-accent bg-ai-accent/8 text-label text-ai-accent transition-[opacity,scale] duration-1400 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none ${layerOn ? "scale-100 opacity-100" : "scale-96 opacity-0"}`}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              className="flex-none"
            >
              <path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z" />
            </svg>
            [AI ELEMENT]
          </div>
        </div>
      </div>

      <Link
        href="/about"
        aria-label={LINK_TEXT}
        data-marked={isMarked}
        className="mt-5 inline-flex min-h-11 items-center gap-1.5 self-center justify-self-center font-mono text-small/[1.75] text-ink no-underline [grid-area:link] lg:mt-2 lg:self-start"
      >
        <span
          aria-hidden="true"
          className={`inline-grid bg-linear-to-t from-ai-marker from-50% to-transparent to-50% bg-left bg-no-repeat px-[0.3em] transition-[background-size] duration-750 ease-[cubic-bezier(.45,.05,.35,1)] motion-reduce:bg-size-[100%_100%] motion-reduce:transition-none ${isMarked ? "bg-size-[100%_100%]" : "bg-size-[0%_100%]"}`}
        >
          {/* The invisible full text reserves the width and keeps it in the server HTML. */}
          <span className="invisible col-start-1 row-start-1 whitespace-pre motion-reduce:visible">
            {LINK_TEXT}
          </span>
          <span className="col-start-1 row-start-1 whitespace-pre motion-reduce:hidden">
            {typed}
          </span>
        </span>
        <ArrowIcon
          size={14}
          className={`transition-opacity delay-650 duration-400 motion-reduce:opacity-100 motion-reduce:transition-none ${isMarked ? "opacity-100" : "opacity-0"}`}
        />
      </Link>
    </section>
  );
}
