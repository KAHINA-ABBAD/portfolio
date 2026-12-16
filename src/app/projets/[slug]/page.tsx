import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { contextLabels } from "@/components/projects/ProjectCard";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { getProjectBySlug, getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Projet introuvable" };
  return pageMetadata({ title: project.title, description: project.summary, path: `/projets/${project.slug}` });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const meta = [
    { label: "Organisation", value: [project.organization, project.location].filter(Boolean).join(" · ") },
    { label: "Utilisateurs", value: project.audience },
    { label: "Durée", value: project.duration },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value));

  return (
    <article>
      <div className="border-b border-line bg-gradient-to-b from-surface-muted to-surface">
        <Container className="py-12 sm:py-16">
          <Link
            href="/projets"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-plum-200 hover:text-fg"
          >
            <Icon name="arrowLeft" className="size-4" />
            Tous les projets
          </Link>
          <div className="mt-6">
            <Badge variant={project.context === "professionnel" ? "accent" : "plum"}>
              {contextLabels[project.context]}
            </Badge>
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">{project.title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-fg-muted">{project.summary}</p>
          <ProjectCover project={project} className="group mt-10 h-56 rounded-3xl sm:h-72" />
        </Container>
      </div>

      <Container className="grid gap-12 py-14 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-12">
          <section aria-labelledby="objectif">
            <h2 id="objectif" className="text-2xl font-bold">
              Objectif
            </h2>
            <p className="mt-3 leading-relaxed text-fg-muted">{project.objective}</p>
          </section>

          <section aria-labelledby="missions">
            <h2 id="missions" className="text-2xl font-bold">
              Missions
            </h2>
            <ul className="mt-4 space-y-3">
              {project.missions.map((mission) => (
                <li key={mission} className="flex gap-3 text-fg-muted">
                  <Icon name="arrowRight" className="mt-1 size-4 shrink-0 text-blush-300" />
                  <span>{mission}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="resultats" className="rounded-2xl border border-blush-400/30 bg-blush-500/10 p-6">
            <h2 id="resultats" className="text-2xl font-bold">
              Résultats
            </h2>
            <ul className="mt-4 space-y-3">
              {project.results.map((result) => (
                <li key={result} className="flex gap-3 font-medium text-fg">
                  <Icon name="check" className="mt-0.5 size-5 shrink-0 text-blush-300" />
                  <span>{result}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="rex">
            <h2 id="rex" className="text-2xl font-bold">
              Retour d&apos;expérience
            </h2>
            <p className="mt-3 leading-relaxed text-fg-muted">{project.lessons}</p>
          </section>
        </div>

        <aside className="h-fit space-y-8 rounded-2xl border border-line p-6 lg:sticky lg:top-24">
          <dl className="space-y-4">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="text-xs font-semibold tracking-wide text-fg-subtle uppercase">{item.label}</dt>
                <dd className="mt-0.5 text-sm text-fg-soft">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div>
            <p className="text-xs font-semibold tracking-wide text-fg-subtle uppercase">Technologies</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li key={tech}>
                  <Badge>{tech}</Badge>
                </li>
              ))}
            </ul>
          </div>
          {project.repositoryUrl || project.demoUrl ? (
            <div className="flex flex-col gap-2">
              {project.repositoryUrl ? (
                <ButtonLink href={project.repositoryUrl} external variant="secondary">
                  <Icon name="github" className="size-4" />
                  Code source
                </ButtonLink>
              ) : null}
              {project.demoUrl ? (
                <ButtonLink href={project.demoUrl} external>
                  Voir la démo
                </ButtonLink>
              ) : null}
            </div>
          ) : null}
        </aside>
      </Container>
    </article>
  );
}
