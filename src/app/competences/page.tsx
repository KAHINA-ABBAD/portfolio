import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/components/motion/Reveal";
import { SkillCategoryCard } from "@/components/skills/SkillCategoryCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { SkillsVisual } from "@/components/headers/PageVisuals";
import { Highlight, Section } from "@/components/ui/Section";
import { getSkillCategories } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Compétences Data Science & IA",
  description:
    "Compétences de Kahina HINNI : IA générative et RAG, data engineering, machine learning, data visualisation, MLOps, Python et SQL.",
  path: "/competences",
});

export default async function SkillsPage() {
  const categories = await getSkillCategories();

  return (
    <>
      <PageHeader
        eyebrow="Compétences"
        title={
          <>
            Des compétences <Highlight>techniques</Highlight> au service de vos projets.
          </>
        }
        description={
          <p>
            Des pipelines RAG au déploiement de modèles, une boîte à outils orientée production. Niveaux
            auto-évalués sur 5.
          </p>
        }
        visual={<SkillsVisual />}
        next={{ href: "#liste-competences", label: "Mes compétences" }}
      />
      <Section
        id="liste-competences"
        eyebrow="Par domaine"
        title="Mes domaines de compétences"
        next={{ href: "#haut", label: "Revenir en haut", direction: "up" }}
      >
        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((category, index) => (
            <Reveal key={category.id} delay={index * 100}>
              <SkillCategoryCard category={category} />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
