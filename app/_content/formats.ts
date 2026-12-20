export type EngagementFormat = {
  /** Anchor of the format's section on /services. */
  id: string;
  title: string;
  /** Shown on the home page card only. */
  summary: string;
  included: string[];
  timing: string;
  start: string;
};

export const engagementFormats: EngagementFormat[] = [
  {
    id: "one-off",
    title: "One-off task",
    summary: "A fix, a feature or an audit.",
    included: [
      "A bug that blocks a release",
      "A new feature in an existing web app",
      "A performance or accessibility audit with a list of fixes",
    ],
    timing:
      "A few days to two weeks, depending on the task; regular status updates along the way.",
    start:
      "You describe the task and share access; I reply with an estimate and a fixed scope before any work starts.",
  },
  {
    id: "short-term",
    title: "Short-term project",
    summary: "A few weeks, a defined scope.",
    included: [
      "A new page, module or internal tool",
      "A migration to a newer stack",
      "An AI feature added to your product",
    ],
    timing:
      "Several weeks with agreed scope and milestones; working results shown at each milestone.",
    start:
      "A call to agree on goals and scope, then a written plan with milestones for your approval.",
  },
  {
    id: "long-term",
    title: "Long-term engagement",
    summary: "Part of your team, month to month.",
    included: [
      "Feature work alongside your team",
      "Ownership of a frontend area",
      "Code review and mentoring",
    ],
    timing:
      "Month to month, part-time or full-time; your sprints and tools, CET time zone.",
    start: "An intro call, then a first real task to get to know the codebase.",
  },
  {
    id: "consulting",
    title: "Consulting",
    summary: "Architecture, code review, team workflow.",
    included: [
      "Frontend architecture review",
      "Review of a PR or a module",
      "Setting up an AI-assisted (agentic) development workflow for a team",
    ],
    timing:
      "A single session or a series; a written summary with recommendations after each.",
    start:
      "Send the context (repo, question, constraints) and we pick a time for a call.",
  },
];

/** Button in every format section on /services. */
export const formatCtaLabel = "Discuss a project";

export const servicesIntro = {
  title: "Services",
  text: "Web development — from a single fix to a long-term place in your team. I work mainly in React and TypeScript, add AI features, and can take on the backend and CI/CD around them. Pick the format that fits your task, or write to me and we'll choose together.",
};

export const servicesCta = {
  question: "Not sure which format fits?",
  answer: "Write to me and we'll figure it out together.",
};
