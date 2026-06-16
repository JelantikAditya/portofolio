export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  role: string;
  year: string;
  demoUrl?: string;
  repoUrl?: string;
  featured: boolean;
  // Gradient accent used for the card thumbnail (Tailwind classes).
  accent: string;
  caseStudy: {
    problem: string;
    solution: string;
    result: string;
  };
};

export const projects: Project[] = [
  {
    slug: "nebula-analytics",
    title: "Nebula Analytics",
    summary:
      "A real-time analytics dashboard with sub-second data streaming and customizable widgets.",
    description:
      "Nebula is a SaaS analytics platform that helps product teams understand user behavior in real time, with a drag-and-drop dashboard builder and granular event tracking.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "WebSockets", "Tailwind"],
    role: "Lead Frontend Engineer",
    year: "2024",
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/yourusername/nebula-analytics",
    featured: true,
    accent: "from-indigo-500 via-violet-500 to-fuchsia-500",
    caseStudy: {
      problem:
        "Existing dashboards refreshed on a 30-second interval, making it impossible for teams to react to live events such as launches and outages.",
      solution:
        "Built a WebSocket pipeline with optimistic UI updates and a virtualized chart layer, plus a drag-and-drop dashboard builder backed by a normalized schema.",
      result:
        "Reduced data latency from 30s to under 800ms and increased daily active dashboard usage by 62%.",
    },
  },
  {
    slug: "kasir-pos",
    title: "Kasir POS",
    summary:
      "An offline-first point-of-sale app for small retailers, with sync and receipt printing.",
    description:
      "Kasir POS lets small Indonesian retailers manage inventory, process sales, and print receipts — even without a stable internet connection — syncing automatically when back online.",
    tags: ["React", "IndexedDB", "Node.js", "PWA", "Stripe"],
    role: "Full-Stack Developer",
    year: "2023",
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/yourusername/kasir-pos",
    featured: true,
    accent: "from-sky-500 via-cyan-500 to-teal-500",
    caseStudy: {
      problem:
        "Retailers in areas with unreliable connectivity lost sales when their POS software required a constant connection.",
      solution:
        "Implemented an offline-first PWA using IndexedDB and a background sync queue, with conflict resolution on reconnect.",
      result:
        "Enabled uninterrupted checkout offline and onboarded 200+ stores in the first quarter.",
    },
  },
  {
    slug: "lumen-docs",
    title: "Lumen Docs",
    summary:
      "A collaborative MDX documentation platform with live preview and instant search.",
    description:
      "Lumen Docs is a documentation tool for engineering teams, featuring MDX authoring, real-time collaboration, versioning, and millisecond full-text search.",
    tags: ["Next.js", "MDX", "Edge Functions", "Algolia"],
    role: "Creator",
    year: "2023",
    demoUrl: "https://example.com",
    repoUrl: "https://github.com/yourusername/lumen-docs",
    featured: true,
    accent: "from-orange-500 via-pink-500 to-violet-500",
    caseStudy: {
      problem:
        "Teams struggled to keep documentation in sync with code, and existing tools had slow search and poor authoring ergonomics.",
      solution:
        "Created an MDX-based editor with live preview, Git-backed versioning, and Algolia-powered search delivered from the edge.",
      result:
        "Improved documentation search speed to <50ms and doubled contribution rates from non-authors.",
    },
  },
  {
    slug: "fitloop",
    title: "FitLoop",
    summary:
      "A habit-tracking mobile web app with streaks, reminders, and shareable progress.",
    description:
      "FitLoop helps people build sustainable fitness habits through streaks, gentle reminders, and a social progress feed — all in a lightweight installable web app.",
    tags: ["React", "TypeScript", "Supabase", "PWA"],
    role: "Solo Developer",
    year: "2022",
    repoUrl: "https://github.com/yourusername/fitloop",
    featured: false,
    accent: "from-emerald-500 via-teal-500 to-cyan-500",
    caseStudy: {
      problem:
        "Most habit apps felt heavy and punitive, leading users to abandon them within a week.",
      solution:
        "Designed a friction-free, encouraging UX with streaks and shareable cards, built as an installable PWA.",
      result:
        "Achieved a 7-day retention rate of 48%, well above the category average.",
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
