import { Briefcase, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { timeline } from "@/content/experience";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-border py-24">
      <div className="container-content">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked & studied"
        />

        <ol className="mt-12 space-y-8 border-l border-border pl-6 sm:pl-8">
          {timeline.map((item, i) => {
            const Icon = item.type === "work" ? Briefcase : GraduationCap;
            return (
              <Reveal as="li" key={`${item.org}-${i}`} delay={i * 0.05} className="relative">
                <span className="absolute -left-[2.1rem] flex h-7 w-7 items-center justify-center rounded-full bg-brand-gradient text-white sm:-left-[2.6rem]">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <div className="card p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                    <span className="text-sm text-muted">{item.period}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-brand-2">{item.org}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
                  {item.highlights ? (
                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-sm text-muted">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-2" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
