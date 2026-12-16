import Link from "next/link";
import type { Project } from "@/data/types";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { ProjectCover } from "./ProjectCover";

export const contextLabels: Record<Project["context"], string> = {
  professionnel: "Projet professionnel",
  academique: "Projet de formation",
};

const contextStyles: Record<Project["context"], string> = {
  professionnel: "bg-rose text-white",
  academique: "bg-violet text-white",
};

/** Carte projet : visuel qui zoome au survol, étiquette de contexte colorée, carte qui se soulève. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      data-ripple
      className="press group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-surface-raised hover:-translate-y-2 hover:border-transparent hover:shadow-2xl hover:shadow-plum-900/15"
    >
      <div className="relative overflow-hidden">
        <ProjectCover project={project} className="h-48 transition-transform duration-500 group-hover:scale-105" />
        <span
          className={cn(
            "absolute top-4 left-4 rounded-full px-3 py-1 text-[11px] font-bold tracking-wider uppercase shadow-sm",
            contextStyles[project.context],
          )}
        >
          {contextLabels[project.context]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl leading-tight">
          <Link href={`/projets/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-xs font-medium text-fg-subtle">
          {project.organization}
          {project.duration ? ` · ${project.duration}` : ""}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">{project.summary}</p>

        <ul className="relative z-10 mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.stack.slice(0, 3).map((tech, index) => (
            <li key={tech}>
              <Tag label={tech} index={index} />
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-fg transition-colors group-hover:text-rose">
            En savoir plus
            <span className="grid size-7 place-items-center rounded-full bg-surface-muted transition-all duration-300 group-hover:translate-x-1 group-hover:bg-rose group-hover:text-white">
              <Icon name="arrowRight" className="size-3.5" />
            </span>
          </span>
          {project.repositoryUrl ? (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="press relative z-10 grid size-8 place-items-center rounded-full bg-surface-muted text-fg-muted hover:bg-violet hover:text-white"
            >
              <Icon name="github" className="size-4" />
              <span className="sr-only">Code source de {project.title}</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
