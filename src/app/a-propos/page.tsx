import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { Interests } from "@/components/about/Interests";
import { Timeline } from "@/components/timeline/Timeline";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { AboutVisual } from "@/components/headers/PageVisuals";
import { Highlight, Section } from "@/components/ui/Section";
import { getEducation, getExperiences, getProfile } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "À propos : parcours et expériences",
  description:
    "Parcours de Kahina HINNI, Ingénieure Data & Intelligence Artificielle à Marseille : Master Expert IA / Data à La Plateforme_, assistant IA RAG déployé en production chez La Communauté.",
  path: "/a-propos",
});

export default async function AboutPage() {
  const [profile, experiences, education] = await Promise.all([
    getProfile(),
    getExperiences(),
    getEducation(),
  ]);

  const facts = [
    { icon: "pin" as const, label: "Localisation", value: profile.location },
    { icon: "check" as const, label: "Langues", value: profile.languages.join(", ") },
  ];

  return (
    <>
      <PageHeader eyebrow="À propos" title={
          <>
            Une passion pour la <Highlight>Data</Highlight> et une envie d&apos;apprendre en continu.
          </>
        } description={<p>{profile.highlight}</p>}
        visual={<AboutVisual />}
        next={{ href: "#qui-suis-je", label: "Qui suis-je" }}
      />

      <Section id="qui-suis-je" next={{ href: "#experiences", label: "Parcours professionnel" }}>
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-fg-muted lg:space-y-4 lg:text-base">
            <h2 className="text-3xl">Qui suis-je</h2>
            {profile.summary.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <aside className="h-fit rounded-[2rem] border border-line bg-surface-raised p-6">
            <Image src="/logo-kh.png" alt="" width={150} height={100} className="-ml-3 h-24 w-auto mix-blend-screen" />
            <p className="mt-4 font-name text-xl font-extrabold tracking-tight text-fg">
              {profile.firstName} {profile.lastName}
            </p>
            <p className="text-sm text-fg-muted">{profile.headline}</p>
            <dl className="mt-6 space-y-4">
              {facts.map((fact) => (
                <div key={fact.label} className="flex gap-3">
                  <Icon name={fact.icon} className="mt-0.5 size-4 shrink-0 text-blush-300" />
                  <div>
                    <dt className="text-xs font-semibold tracking-wide text-fg-subtle uppercase">{fact.label}</dt>
                    <dd className="text-sm text-fg-soft">{fact.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            {profile.cvUrl ? (
              <ButtonLink href={profile.cvUrl} download className="mt-6 w-full">
                <Icon name="download" className="size-4" />
                Télécharger mon CV
              </ButtonLink>
            ) : null}
          </aside>
        </div>
      </Section>

      <Section
        id="experiences"
        tone="cream"
        eyebrow="Expériences"
        title="Parcours professionnel"
        next={{ href: "#formation", label: "Diplômes et formations" }}
      >
        <Timeline
          columns={3}
          items={experiences.map((experience) => ({
            id: experience.id,
            period: experience.durationLabel,
            title: experience.title,
            subtitle: `${experience.company} · ${experience.location}`,
            content: (
              <ul className="list-disc space-y-1.5 pl-5">
                {experience.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            ),
          }))}
        />
      </Section>

      <Section
        id="formation"
        eyebrow="Formation"
        title="Diplômes et formations"
        next={{ href: "#centres-interet", label: "Centres d'intérêt" }}
      >
        <Timeline
          columns={3}
          items={education.map((item) => ({
            id: item.id,
            period: item.durationLabel,
            title: item.title,
            subtitle: [item.level, item.school, item.location].filter(Boolean).join(" · "),
            badge:
              item.status === "en-cours" ? (
                <Badge variant="accent">En cours</Badge>
              ) : (
                <Badge variant="plum">Obtenu</Badge>
              ),
          }))}
        />
      </Section>

      <Section
        id="centres-interet"
        tone="cream"
        eyebrow="En dehors du travail"
        title="Centres d'intérêt"
        next={{ href: "#haut", label: "Revenir en haut", direction: "up" }}
      >
        <Interests interests={profile.interests} />
      </Section>
    </>
  );
}
