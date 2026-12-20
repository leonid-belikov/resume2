import { roleTitle } from "./role";

/** Which /about view shows an item: `before` is the work without agents, `now` adds the agentic workflow. */
export type View = "both" | "before" | "now";
export type ViewMode = Exclude<View, "both">;

export type ViewItem = { view: View };

export function isShown(item: ViewItem, mode: ViewMode) {
  return item.view === "both" || item.view === mode;
}

/** The `?view` query value on /about: only `before` switches away from the default `now`. */
export function parseViewMode(value: string | null): ViewMode {
  return value === "before" ? "before" : "now";
}

export type TextItem = ViewItem & { text: string };

export type AboutHeroContent = {
  name: TextItem;
  title: TextItem;
  aiLine: TextItem;
  availability: TextItem & { additionalText: string };
};

export const aboutHero: AboutHeroContent = {
  name: { text: "Leonid Belikov", view: "both" },
  title: { text: roleTitle, view: "both" },
  aiLine: { text: "Now amplified by Agentic SDLC", view: "now" },
  availability: {
    text: "Open to new roles",
    additionalText: "Remote or Belgrade",
    view: "both",
  },
};

export const summaryParagraphs: TextItem[] = [
  {
    text: "Eight years in frontend, most of them building complex browser products in React and TypeScript.",
    view: "both",
  },
  {
    text: "At Instories, my last full-time role, I built the frontend of a web video editor that includes in-browser processing of user video, real-time editing, AI features (background removal, cutting long videos into shorts) and billing.",
    view: "both",
  },
  {
    text: "Today I run an agentic workflow: I step in only at the checkpoints — intent, plan, review, retro.",
    view: "now",
  },
  {
    text: "Everything else is automated. The agent works within guardrails of hooks, permissions and CI, and every retro tightens the process.",
    view: "now",
  },
];

export type Skill = ViewItem & { name: string };
/** Groups show in every view; their skills carry the view marks. */
export type SkillGroup = { name: string; skills: Skill[] };

const both = (...names: string[]): Skill[] =>
  names.map((name) => ({ name, view: "both" }));

export const skillGroups: SkillGroup[] = [
  {
    name: "Core",
    skills: [
      ...both("TypeScript", "React", "Zustand", "Redux", "React Query", "Radix UI", "Tailwind CSS"),
      { name: "Next.js", view: "now" },
    ],
  },
  {
    name: "Browser APIs",
    skills: both("WebCodecs", "Web Workers", "SharedArrayBuffer", "OPFS", "Web Audio API", "Canvas"),
  },
  {
    name: "Product & tooling",
    skills: [
      ...both("Sentry", "Google Analytics", "Amplitude", "Feature flags", "Figma", "Chrome DevTools"),
      { name: "CI/CD", view: "now" },
    ],
  },
  {
    name: "AI-assisted development",
    skills: [
      ...both("Cursor", "AI code review"),
      { name: "Claude Code", view: "now" },
      { name: "Agentic SDLC", view: "now" },
    ],
  },
];

export type Highlight = ViewItem & {
  id: string;
  title: string;
  body: string;
  link?: { label: string; href: string };
  /** A `now` sticker placed over this `before` card, which stays visible beneath it. */
  covers?: string;
};

export const highlights: Highlight[] = [
  {
    id: "video-loading",
    title: "18× faster video loading",
    body: "Built a media pipeline: a worker decodes frames on demand with WebCodecs and shares them zero-copy via SharedArrayBuffer. On a 5-minute clip, time to the first editable frame dropped from ~4 min to 13 s.",
    view: "both",
  },
  {
    id: "editor-ui",
    title: "Responsive editor UI",
    body: "Kept the video editor smooth under heavy interaction: drag-and-drop on the canvas and timeline, real-time object manipulation, keyboard shortcuts, with targeted React render optimization.",
    view: "both",
  },
  {
    id: "day-one",
    title: "Frontend from day one",
    body: "At Mobile Media and Instories, started as the only frontend developer: chose the stack, set up the repo, made the architecture decisions and shipped to production.",
    view: "both",
  },
  {
    id: "dashboards",
    title: "Role-based dashboards",
    body: "At Mobile Media, designed and built admin and user dashboards for a freelance marketplace, with no designer on the team: role-based permissions, data-dense tables, lists and charts.",
    view: "both",
  },
  {
    id: "telemetry",
    title: "Shipping with telemetry",
    body: "Set up Sentry and triaged production errors, and wired Amplitude and Google Analytics into the product.",
    view: "both",
  },
  {
    id: "ai-assisted",
    title: "AI-assisted development",
    body: "At Instories: Cursor for routine code and self-review, plus an automated review bot on every PR. Architecture and core logic I designed and wrote by hand.",
    view: "before",
  },
  {
    id: "agentic-sdlc",
    title: "Agentic SDLC",
    body: "My own Claude Code workflow: I set intent and acceptance criteria and approve the plan; the agent implements; I review every diff before merge. This site is built that way —",
    link: { label: "see the repo", href: "https://github.com/leonid-belikov/resume2" },
    view: "now",
    covers: "ai-assisted",
  },
];
