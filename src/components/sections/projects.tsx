import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { featuredProjects } from "@/content/projects";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-24">
      <div className="container-content">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="A few projects I'm proud of. Each links to a short case study with the problem, approach, and outcome."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 3) * 0.08} as="div" className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
