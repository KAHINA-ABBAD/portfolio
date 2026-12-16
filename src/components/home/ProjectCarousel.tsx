"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/data/types";
import { cn } from "@/lib/cn";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";

/** Un projet à la fois, avec flèches et points de navigation. */
export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const count = projects.length;
  const project = projects[index];
  if (!project) return null;

  const go = (step: number) => setIndex((value) => (value + step + count) % count);

  return (
    <div className="relative">
      <div className="mb-5 flex items-center justify-end gap-3">
        {[
          { step: -1, icon: "chevronLeft" as const, label: "Projet précédent" },
          { step: 1, icon: "chevronRight" as const, label: "Projet suivant" },
        ].map((button) => (
          <button
            key={button.label}
            type="button"
            onClick={() => go(button.step)}
            data-ripple
            className="press grid size-10 place-items-center rounded-full text-white ring-1 ring-white/20 hover:bg-rose hover:ring-rose"
          >
            <Icon name={button.icon} className="size-4" />
            <span className="sr-only">{button.label}</span>
          </button>
        ))}
      </div>

      <article
        key={project.slug}
        aria-live="polite"
        className="glass group relative animate-[fade-up_0.5s_cubic-bezier(0.22,1,0.36,1)_both] overflow-hidden rounded-[1.75rem] p-4 transition-shadow duration-300 hover:shadow-2xl hover:shadow-rose/20"
      >
        <div className="overflow-hidden rounded-2xl">
          <ProjectCover project={project} className="h-52 transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div className="px-3 pt-6 pb-3">
          <h3 className="text-xl">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-fg-muted">{project.summary}</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
              {project.stack.slice(0, 3).map((tech, techIndex) => (
                <li key={tech}>
                  <Tag label={tech} index={techIndex} />
                </li>
              ))}
            </ul>
            <Link
              href={`/projets/${project.slug}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-blush-300 hover:text-white"
            >
              Voir le projet
              <Icon name="chevronRight" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </article>

      <div className="mt-6 flex justify-center gap-2">
        {projects.map((item, dot) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => setIndex(dot)}
            aria-label={`Afficher ${item.title}`}
            aria-current={dot === index ? "true" : undefined}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              dot === index ? "w-8 bg-gradient-to-r from-rose to-orchid" : "w-2 bg-white/25 hover:bg-white/50",
            )}
          />
        ))}
      </div>
    </div>
  );
}
