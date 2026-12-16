import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectsVisual } from "@/components/headers/PageVisuals";
import { Highlight, Section } from "@/components/ui/Section";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Projets Data & IA",
  description:
    "Projets de Kahina HINNI : assistant IA RAG en production, automatisation de factures, prédiction de la qualité de l'air en machine learning.",
  path: "/projets",
});

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHeader
        eyebrow="Projets"
        title={
          <>
            Des projets concrets, pour des solutions <Highlight>réelles</Highlight>.
          </>
        }
        description={<p>Chaque projet part d&apos;un besoin métier et va jusqu&apos;à une solution utilisée.</p>}
        visual={<ProjectsVisual titles={projects.map((project) => project.title)} />}
        next={{ href: "#liste-projets", label: "Les projets" }}
      />
      <Section id="liste-projets" next={{ href: "#haut", label: "Revenir en haut", direction: "up" }}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 120} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
