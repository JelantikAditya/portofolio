export type TimelineItem = {
  type: "work" | "education";
  title: string;
  org: string;
  period: string;
  description: string;
  highlights?: string[];
};

export const timeline: TimelineItem[] = [
  {
    type: "work",
    title: "Senior Frontend Engineer",
    org: "Nimbus Technologies",
    period: "2023 — Present",
    description:
      "Lead development of customer-facing web products used by 100k+ monthly users.",
    highlights: [
      "Cut LCP by 40% through image optimization and code-splitting",
      "Established the design-system component library used across 4 products",
      "Mentored 3 junior engineers and led frontend hiring",
    ],
  },
  {
    type: "work",
    title: "Full-Stack Developer",
    org: "Studio Kode",
    period: "2021 — 2023",
    description:
      "Built end-to-end web applications for startups and SMEs across fintech and e-commerce.",
    highlights: [
      "Shipped 12+ production projects with Next.js and Node.js",
      "Integrated payments, auth, and third-party APIs",
    ],
  },
  {
    type: "education",
    title: "B.Sc. in Computer Science",
    org: "University of Indonesia",
    period: "2017 — 2021",
    description:
      "Focused on software engineering, algorithms, and human-computer interaction.",
    highlights: ["Graduated with honors (GPA 3.8/4.0)"],
  },
];
