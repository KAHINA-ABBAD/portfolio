import type { Project } from "@/data/types";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "@/components/ui/Icon";

/**
 * Visuel décoratif généré en CSS, en attendant de vraies captures des projets.
 * Remplaçable par un champ `coverImage` stocké dans S3.
 */
const covers: Record<string, { gradient: string; icon: IconName }> = {
  "assistant-ia-rag": { gradient: "from-rose via-blush-500 to-[#f3a3c6]", icon: "sparkles" },
  "automatisation-factures": { gradient: "from-violet via-plum-500 to-rose", icon: "check" },
  "prediction-qualite-air": { gradient: "from-violet via-orchid to-[#e889c4]", icon: "chart" },
};

const fallback = { gradient: "from-plum-900 to-rose", icon: "sparkles" as IconName };

export function getProjectVisual(slug: string) {
  return covers[slug] ?? fallback;
}

export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  const cover = getProjectVisual(project.slug);

  return (
    <div aria-hidden className={cn("relative overflow-hidden bg-gradient-to-br", cover.gradient, className)}>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute -right-10 -bottom-10 size-40 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid size-16 place-items-center rounded-2xl bg-white/15 text-white ring-1 ring-white/30 backdrop-blur transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
          <Icon name={cover.icon} className="size-8" />
        </span>
      </div>
    </div>
  );
}
