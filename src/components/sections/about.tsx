import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/content/site";

const highlights = [
  "5+ years building production web apps",
  "Obsessed with performance & accessibility",
  "From idea to shipped — design to deploy",
  "Clear communicator, reliable collaborator",
];

const stats = [
  { value: "5+", label: "Years experience" },
  { value: "30+", label: "Projects shipped" },
  { value: "100k+", label: "Users reached" },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24">
      <div className="container-content">
        <SectionHeading
          eyebrow="About"
          title="A developer who cares about the details"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr,1fr] lg:items-start">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted">
            <p>
              I&apos;m {siteConfig.name}, a {siteConfig.role.toLowerCase()} based in{" "}
              {siteConfig.location}. I love turning complex problems into simple, elegant
              interfaces that feel fast and effortless to use.
            </p>
            <p>
              My work spans the full stack — from crafting pixel-perfect, accessible front
              ends to designing reliable APIs and data layers. I care deeply about the craft:
              clean code, thoughtful UX, and measurable results.
            </p>
            <p>
              When I&apos;m not shipping, you&apos;ll find me exploring new tools, contributing
              to open source, or writing about the web platform.
            </p>

            <ul className="grid gap-3 pt-4 sm:grid-cols-2">
              {highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-foreground">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-2" aria-hidden />
                  <span className="text-sm">{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal from="left" delay={0.1} className="grid gap-4">
            <div className="card overflow-hidden p-1">
              <div className="rounded-[0.6rem] bg-brand-gradient p-8 text-white">
                <p className="font-display text-lg font-semibold">
                  &ldquo;Build it like someone smart will read the code — and someone busy will
                  use the product.&rdquo;
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="card p-4 text-center">
                  <div className="font-display text-2xl font-bold text-gradient">{s.value}</div>
                  <div className="mt-1 text-xs text-muted">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
