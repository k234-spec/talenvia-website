export type Service = {
  slug: string;
  title: string;
  summary: string;
  details: string[];
  icon: "search" | "strategy" | "advisory" | "culture";
  image: string;
};

export const services: Service[] = [
  {
    slug: "executive-search",
    title: "Executive Search",
    summary:
      "Retained search for leadership and hard-to-fill roles, run with rigor and discretion.",
    details: [
      "Role scoping and market mapping",
      "Confidential outreach to passive candidates",
      "Structured interviews and reference checks",
      "Offer strategy and close support",
    ],
    icon: "search",
    image: "/images/image4.jpeg",  // C-Level executive search meeting
  },
  {
    slug: "talent-strategy",
    title: "Talent Strategy",
    summary:
      "Workforce planning that connects your hiring roadmap to real business goals.",
    details: [
      "Org design and headcount planning",
      "Compensation benchmarking",
      "Hiring funnels and scorecards",
      "Employer brand and candidate experience",
    ],
    icon: "strategy",
    image: "/images/image9.jpeg",  // Talent Strategy 2026 presentation
  },
  {
    slug: "hr-advisory",
    title: "HR Advisory",
    summary:
      "Fractional HR leadership and process design for teams scaling past their first structure.",
    details: [
      "Policies, handbooks, and compliance basics",
      "Onboarding and performance frameworks",
      "Manager coaching and enablement",
      "HRIS and tooling selection",
    ],
    icon: "advisory",
    image: "/images/image5.jpeg",  // Employee Training presentation
  },
  {
    slug: "culture-retention",
    title: "Culture & Retention",
    summary:
      "Keep the people you worked hard to hire with programs that actually move retention.",
    details: [
      "Engagement and exit-interview analysis",
      "Career pathing and internal mobility",
      "DEI and inclusion program design",
      "Leadership and team development",
    ],
    icon: "culture",
    image: "/images/image1.jpeg",  // Leadership & Talent Management diagram
  },
];

export const stats = [
  { value: "120+", label: "Searches completed" },
  { value: "3 wks", label: "Avg. time to shortlist" },
  { value: "92%", label: "First-year retention" },
  { value: "40+", label: "Companies partnered" },
];

export const values = [
  {
    title: "People first, always",
    body: "We treat every candidate and client like a long-term relationship, not a transaction.",
  },
  {
    title: "Evidence over instinct",
    body: "Structured processes and clear scorecards replace gut-feel hiring and hidden bias.",
  },
  {
    title: "Discretion by default",
    body: "Sensitive searches and people decisions are handled with total confidentiality.",
  },
];
