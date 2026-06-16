export const siteConfig = {
  name: "Alex Pratama",
  role: "Software & Web Developer",
  tagline: "I build fast, accessible, and beautiful web experiences.",
  description:
    "Portfolio of Alex Pratama — a software and web developer specializing in modern, performant web applications with Next.js, TypeScript, and thoughtful design.",
  location: "Jakarta, Indonesia",
  email: "hello@alexpratama.dev",
  resumeUrl: "/cv.pdf",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-domain.com",
  socials: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    twitter: "https://twitter.com/yourusername",
  },
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;
