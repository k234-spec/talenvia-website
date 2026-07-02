export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  image: string;
  title: string;
  summary: string;
  challenge: string;
  approach: string[];
  results: { metric: string; label: string }[];
  quote: { text: string; author: string; role: string };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "series-b-leadership-team",
    client: "Northwind Robotics",
    industry: "Hardware / Robotics",
    image: "/images/image8.jpeg",  // Consulting team group photo
    title: "Building a leadership team ahead of a Series B",
    summary:
      "We placed a VP of Engineering and Head of People in under 10 weeks, giving investors confidence the team could scale.",
    challenge:
      "Northwind had strong product traction but a thin leadership bench. With a Series B on the horizon, they needed senior operators who had scaled hardware teams before — and they needed them fast, without derailing the founders' fundraising.",
    approach: [
      "Ran a focused market map of scale-stage hardware leaders",
      "Built calibrated scorecards with the founders and lead investor",
      "Managed a confidential, parallel process for both roles",
      "Coached the team through competitive offers and close",
    ],
    results: [
      { metric: "9 wks", label: "From kickoff to two signed offers" },
      { metric: "2", label: "Senior leaders placed" },
      { metric: "100%", label: "Still in seat after 18 months" },
    ],
    quote: {
      text: "Talenvia understood our stage better than firms three times their size. The shortlist was tight and every candidate was a real contender.",
      author: "Priya Nair",
      role: "Co-founder & CEO, Northwind Robotics",
    },
  },
  {
    slug: "scaling-support-org",
    client: "Ledgerly",
    industry: "Fintech / SaaS",
    image: "/images/image6.jpeg",  // HR Analytics Dashboard
    title: "Scaling a support org from 6 to 40 without losing culture",
    summary:
      "A workforce plan and hiring engine that let a fintech triple its support team in two quarters while lifting CSAT.",
    challenge:
      "Ledgerly's customer base was growing faster than its support team. Ad-hoc hiring was hurting quality and onboarding was inconsistent, putting their CSAT scores at risk.",
    approach: [
      "Designed role levels, scorecards, and a structured interview loop",
      "Built a repeatable hiring funnel with clear SLAs",
      "Created a 30-60-90 onboarding framework for new hires",
      "Trained internal interviewers to run the process independently",
    ],
    results: [
      { metric: "6 → 40", label: "Team size in two quarters" },
      { metric: "+11 pts", label: "CSAT improvement" },
      { metric: "18 days", label: "Average time to hire" },
    ],
    quote: {
      text: "They didn't just fill roles — they left us with a hiring system our own managers can run. That's the part that keeps paying off.",
      author: "Marcus Bell",
      role: "COO, Ledgerly",
    },
  },
  {
    slug: "first-hr-function",
    client: "Veranda Health",
    industry: "Healthcare",
    image: "/images/image7.jpeg",  // Business women team meeting
    title: "Standing up a first real HR function at 80 employees",
    summary:
      "Fractional HR leadership that took a growing clinic group from ad-hoc people ops to a compliant, structured foundation.",
    challenge:
      "Veranda had grown to 80 staff across four clinics with no dedicated HR. Policies were inconsistent, onboarding varied by location, and leaders were spending too much time on people issues.",
    approach: [
      "Audited existing policies and closed compliance gaps",
      "Built a unified handbook and onboarding across all sites",
      "Introduced a lightweight performance and feedback cadence",
      "Selected and rolled out an HRIS suited to their size",
    ],
    results: [
      { metric: "4", label: "Clinics on one consistent playbook" },
      { metric: "-35%", label: "Manager time spent on HR issues" },
      { metric: "1", label: "HRIS live in 6 weeks" },
    ],
    quote: {
      text: "We finally feel like a real organization, not four clinics improvising. Talenvia gave us the structure we didn't know how to build.",
      author: "Dr. Elena Ruiz",
      role: "Managing Partner, Veranda Health",
    },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
