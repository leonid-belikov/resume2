import type { ViewMode } from "./about";

export type PortraitImage = {
  /** 600 px wide, for 1x screens. */
  src: string;
  /** 1200 px wide, for 2x screens. */
  src2x: string;
  alt: string;
};

export const portraitImages: Record<ViewMode, PortraitImage> = {
  before: {
    src: "/static/portrait-source-transparent-600.webp",
    src2x: "/static/portrait-source-transparent-1200.webp",
    alt: "Portrait photo of Leonid Belikov",
  },
  now: {
    src: "/static/portrait-target-transparent-600.webp",
    src2x: "/static/portrait-target-transparent-1200.webp",
    alt: "Digital portrait of Leonid Belikov in pink and blue, with glowing eyes and pixel glitches",
  },
};
