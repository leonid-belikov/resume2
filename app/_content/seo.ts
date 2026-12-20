import { jobTitle } from "./role";

/** The production origin. Other environments use it too: their canonical URLs point to production. */
export const siteUrl = "https://leonidbelikov.com";

export const keywords = [
  "React",
  "TypeScript",
  "AI features",
  "agentic workflow",
];

export type PageSeo = {
  path: string;
  /** Filled into the title template; the home page has none and uses the default title. */
  title?: string;
  description: string;
};

export const pageSeo: Record<"home" | "services" | "about", PageSeo> = {
  home: {
    path: "/",
    description:
      "Web development and consulting in React and TypeScript, with AI features and an agentic workflow. From a single fix to a long-term engagement.",
  },
  services: {
    path: "/services",
    title: "Services",
    description:
      "One-off tasks, short-term projects, long-term engagements and consulting. React and TypeScript, AI features, the backend and CI/CD around them.",
  },
  about: {
    path: "/about",
    title: "About",
    description:
      "Eight years in frontend, most of them on complex React and TypeScript products, including AI features in a video editor. Now running an agentic workflow.",
  },
};

/** The text in the image repeats the job title and the offer from the home hero: redraw it when they change. */
export const ogImage = {
  url: "/static/og-image.png",
  width: 1200,
  height: 630,
  alt: `Leonid Belikov, ${jobTitle}`,
};
