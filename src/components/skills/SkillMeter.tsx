import type { SkillLevel } from "@/data/types";
import { cn } from "@/lib/cn";

const levelLabels: Record<SkillLevel, string> = {
  1: "Notions",
  2: "Intermédiaire",
  3: "Bon niveau",
  4: "Avancé",
  5: "Expert",
};

export function SkillMeter({ level }: { level: SkillLevel }) {
  return (
    <span className="flex items-center gap-1" role="img" aria-label={`Niveau ${level} sur 5 : ${levelLabels[level]}`}>
      {[1, 2, 3, 4, 5].map((step) => (
        <span
          key={step}
          className={cn("size-2.5 rounded-full", step <= level ? "bg-blush-500" : "bg-line")}
        />
      ))}
    </span>
  );
}
