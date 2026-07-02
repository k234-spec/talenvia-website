export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string; // ISO
  readingTime: string;
  author: string;
  // Body as an array of paragraphs / headings for simple rendering.
  body: { type: "h2" | "p"; text: string }[];
};

export const posts: Post[] = [
  {
    slug: "structured-interviews-beat-gut-feel",
    title: "Why structured interviews beat gut feel every time",
    excerpt:
      "Unstructured interviews feel insightful and predict almost nothing. Here's how to build a process that actually forecasts performance.",
    category: "Hiring",
    image: "/images/image2.jpeg",  // AI Recruitment interview handshake
    date: "2026-05-12",
    readingTime: "5 min read",
    author: "Talenvia Team",
    body: [
      { type: "p", text: "Most hiring managers trust their instincts. They walk out of an interview convinced they 'just know' whether someone will succeed. The research is unambiguous: that confidence is misplaced." },
      { type: "h2", text: "The problem with the classic interview" },
      { type: "p", text: "Free-form conversations reward candidates who are charming, articulate, and similar to the interviewer — none of which reliably predict job performance. Worse, they open the door to bias that's hard to see and harder to defend." },
      { type: "h2", text: "What structure actually means" },
      { type: "p", text: "A structured interview asks every candidate the same job-relevant questions, scored against a defined rubric. It's not robotic — it's fair. Everyone gets the same shot, and you compare like for like." },
      { type: "h2", text: "Making it work in practice" },
      { type: "p", text: "Start with a scorecard tied to the outcomes of the role. Write questions that surface evidence for each competency. Have interviewers score independently before they discuss. The debrief becomes a comparison of evidence, not a popularity contest." },
    ],
  },
  {
    slug: "first-hr-hire-timing",
    title: "When should you make your first HR hire?",
    excerpt:
      "Too early and it's overhead; too late and you're firefighting. A practical framework for founders wondering if it's time.",
    category: "People Ops",
    image: "/images/image11.jpeg", // HR Strategy wheel diagram
    date: "2026-04-03",
    readingTime: "4 min read",
    author: "Talenvia Team",
    body: [
      { type: "p", text: "There's no magic headcount that says 'hire HR now.' But there are signals — and by the time most founders notice them, they're already overdue." },
      { type: "h2", text: "The signals to watch" },
      { type: "p", text: "Managers spending hours on people issues. Onboarding that varies by who runs it. Compliance questions no one owns. Compensation decided ad hoc. When two or three of these are true, the cost of not hiring is already real." },
      { type: "h2", text: "Fractional first, full-time later" },
      { type: "p", text: "You rarely need a full-time HR leader on day one. A fractional partner can build the foundation — policies, onboarding, an HRIS — and hand it to a full-time hire once the structure justifies the seat." },
    ],
  },
  {
    slug: "retention-starts-at-hello",
    title: "Retention starts at hello",
    excerpt:
      "The best time to prevent a resignation is before someone accepts the offer. How onboarding shapes who stays.",
    category: "Retention",
    image: "/images/image10.jpeg", // Talent Acquisition illustration
    date: "2026-02-20",
    readingTime: "6 min read",
    author: "Talenvia Team",
    body: [
      { type: "p", text: "Companies obsess over exit interviews. By then, the decision is made. If you want to understand retention, look at the first 90 days — that's where staying or leaving is quietly decided." },
      { type: "h2", text: "The first week sets the tone" },
      { type: "p", text: "New hires form durable impressions fast. A messy first week — no laptop, no clear owner, no plan — signals that the company is disorganized, and that impression is expensive to reverse." },
      { type: "h2", text: "A 30-60-90 that means something" },
      { type: "p", text: "Give every new hire clarity on what good looks like at 30, 60, and 90 days. Pair them with a peer. Check in deliberately, not just when something goes wrong. Retention is built in these small, early moments." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${months[month - 1]} ${day}, ${year}`;
}
