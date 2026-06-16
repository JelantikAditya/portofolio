import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { skillCategories } from "@/content/skills";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-border py-24">
      <div className="container-content">
        <SectionHeading
          eyebrow="Skills"
          title="Tools & technologies I work with"
          description="A pragmatic toolkit I reach for to ship reliable, maintainable products."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, i) => (
            <Reveal
              key={category.title}
              delay={i * 0.05}
              className="card h-full p-6"
            >
              <h3 className="font-display text-base font-semibold">{category.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border bg-surface-2 px-3 py-1 text-sm text-muted transition-colors hover:border-brand-2/50 hover:text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
