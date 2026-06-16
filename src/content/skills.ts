export type SkillCategory = {
  title: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Frameworks & Libraries",
    items: ["Next.js", "React", "Node.js", "Express", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Tools & Platforms",
    items: ["Git & GitHub", "Vercel", "Docker", "PostgreSQL", "Figma", "Vite"],
  },
  {
    title: "Practices",
    items: ["Responsive Design", "Web Accessibility", "SEO", "Testing", "CI/CD", "Performance"],
  },
];
