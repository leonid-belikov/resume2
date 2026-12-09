export type EngagementFormat = {
  /** Anchor of the format's section on /services. */
  id: string;
  title: string;
  summary: string;
};

export const engagementFormats: EngagementFormat[] = [
  { id: "one-off", title: "One-off task", summary: "A fix, a feature or an audit." },
  { id: "short-term", title: "Short-term project", summary: "A few weeks, a defined scope." },
  { id: "long-term", title: "Long-term engagement", summary: "Part of your team, month to month." },
  { id: "consulting", title: "Consulting", summary: "Architecture, code review, team workflow." },
];
