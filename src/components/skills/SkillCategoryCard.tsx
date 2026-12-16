import type { SkillCategory } from "@/data/types";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { SkillMeter } from "./SkillMeter";

export function SkillCategoryCard({ category }: { category: SkillCategory }) {
  return (
    <SpotlightCard className="press h-full hover:-translate-y-1">
    <article className="p-6 lg:p-5">
      <h3 className="text-lg font-semibold">{category.title}</h3>
      <p className="mt-1 text-sm text-fg-subtle">{category.description}</p>
      <ul className="mt-5 space-y-3 lg:mt-4 lg:space-y-2">
        {category.skills.map((skill) => (
          <li key={skill.name} className="flex items-center justify-between gap-4">
            <span className="text-sm text-fg-soft">{skill.name}</span>
            <SkillMeter level={skill.level} />
          </li>
        ))}
      </ul>
    </article>
    </SpotlightCard>
  );
}
