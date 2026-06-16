import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github, Lightbulb, Target, TrendingUp } from "lucide-react";
import { getProject, projects } from "@/content/projects";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, type: "article" },
  };
}

const caseStudyBlocks = [
  { key: "problem", title: "The problem", Icon: Target },
  { key: "solution", title: "The solution", Icon: Lightbulb },
  { key: "result", title: "The result", Icon: TrendingUp },
] as const;

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="pt-24">
      {/* Header */}
      <header className="container-content py-12">
        <Link
          href="/#projects"
          className="focus-ring inline-flex items-center gap-2 rounded text-sm text-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to projects
        </Link>

        <div className="mt-8 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
            <span>{project.year}</span>
            <span aria-hidden>·</span>
            <span>{project.role}</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight">
            <span className="text-gradient">{project.title}</span>
          </h1>
          <p className="mt-4 text-lg text-muted">{project.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            {project.demoUrl ? (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Live demo
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            ) : null}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Github className="h-4 w-4" aria-hidden />
                View code
              </a>
            ) : null}
          </div>
        </div>
      </header>

      {/* Hero banner */}
      <div className="container-content">
        <div className={`aspect-[21/9] w-full overflow-hidden rounded-card bg-gradient-to-br ${project.accent}`} />
      </div>

      {/* Body */}
      <div className="container-content grid gap-12 py-16 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-10">
          {caseStudyBlocks.map(({ key, title, Icon }) => (
            <section key={key}>
              <h2 className="flex items-center gap-3 font-display text-xl font-semibold">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-gradient text-white">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {project.caseStudy[key]}
              </p>
            </section>
          ))}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <h2 className="font-display text-base font-semibold">Project details</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-muted">Role</dt>
                <dd className="mt-0.5 font-medium">{project.role}</dd>
              </div>
              <div>
                <dt className="text-muted">Year</dt>
                <dd className="mt-0.5 font-medium">{project.year}</dd>
              </div>
              <div>
                <dt className="text-muted">Tech stack</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-surface-2 px-2.5 py-1 text-xs text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      <div className="container-content pb-24">
        <div className="card flex flex-col items-center gap-4 p-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h2 className="font-display text-lg font-semibold">Like what you see?</h2>
            <p className="mt-1 text-sm text-muted">Let&apos;s talk about your project.</p>
          </div>
          <Link href="/#contact" className="btn-primary">
            Get in touch
          </Link>
        </div>
      </div>
    </article>
  );
}
