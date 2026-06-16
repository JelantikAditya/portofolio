import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5">
      <Link
        href={`/projects/${project.slug}`}
        className="focus-ring relative block aspect-[16/10] overflow-hidden"
        aria-label={`View case study: ${project.title}`}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.accent} transition-transform duration-500 group-hover:scale-105`}
        />
        <div className="absolute inset-0 flex items-end p-5">
          <span className="font-display text-2xl font-bold text-white/95 drop-shadow">
            {project.title}
          </span>
        </div>
        <span className="absolute right-4 top-4 rounded-full bg-black/20 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {project.year}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold">
          <Link href={`/projects/${project.slug}`} className="focus-ring rounded hover:text-brand-2">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.slice(0, 4).map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-surface-2 px-2.5 py-1 text-xs text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center gap-4 border-t border-border pt-4 text-sm">
          <Link
            href={`/projects/${project.slug}`}
            className="focus-ring inline-flex items-center gap-1 rounded font-medium text-foreground hover:text-brand-2"
          >
            Case study
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring ml-auto inline-flex items-center gap-1 rounded text-muted hover:text-foreground"
            >
              <Github className="h-4 w-4" aria-hidden />
              Code
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
