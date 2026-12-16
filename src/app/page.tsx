import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { FitScreen } from "@/components/motion/FitScreen";
import { Hero } from "@/components/home/Hero";
import { ProjectCarousel } from "@/components/home/ProjectCarousel";
import { SectionArrow } from "@/components/home/SectionArrow";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonArrow, ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Eyebrow, Highlight } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { getEducation, getProfile, getProjects } from "@/lib/content";
import { ASSISTANT_NAME } from "@/lib/chat/persona";
import { jsonLd, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({ description: siteConfig.description, path: "/" });

const TOOLS: { name: string; icon: IconName; color: string }[] = [
  { name: "Python", icon: "code", color: "text-[#7cc4ff]" },
  { name: "SQL", icon: "database", color: "text-[#6ea8ff]" },
  { name: "Power BI", icon: "chart", color: "text-[#f5c04a]" },
  { name: "Docker", icon: "box", color: "text-[#4ab3f5]" },
  { name: "FastAPI", icon: "bolt", color: "text-[#3ddc97]" },
  { name: "LangChain", icon: "link", color: "text-blush-300" },
];

/** Petite section en deux colonnes, utilisée pour chaque bloc de l'accueil. */
interface BlockProps {
  id: string;
  children: ReactNode;
  className?: string;
  /** Partie suivante, atteinte en cliquant sur la flèche en bas du bloc */
  next: { href: string; label: string; direction?: "down" | "up" };
}

function Block({ id, children, className, next }: BlockProps) {
  return (
    // Sur grand écran, chaque partie fait exactement un écran (moins l'en-tête de 5rem) :
    // le contenu est centré et la flèche reste visible en bas, sans espace perdu au-dessus.
    // Sur les écrans peu hauts, le contenu est légèrement réduit (zoom) pour tenir en entier.
    <section
      id={id}
      className={cn(
        "scroll-mt-20 pt-24 pb-10 sm:pt-32 sm:pb-12 lg:flex lg:min-h-[calc(100svh-5rem)] lg:flex-col lg:justify-between lg:pt-6 lg:pb-3",
        className,
      )}
    >
      <FitScreen>
        <Container className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-24">{children}</Container>
      </FitScreen>
      <SectionArrow href={next.href} label={next.label} direction={next.direction} className="mt-16 sm:mt-20 lg:mt-6" />
    </section>
  );
}

export default async function HomePage() {
  const [profile, projects, education] = await Promise.all([getProfile(), getProjects(), getEducation()]);
  const socialUrl = (platform: string) => profile.socials.find((link) => link.platform === platform)?.url ?? null;
  const linkedin = socialUrl("linkedin");
  const github = socialUrl("github");

  // Données structurées : décrivent Kahina (métier, ville, profils, compétences) pour Google.
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#site`,
        url: siteConfig.url,
        name: siteConfig.title,
        inLanguage: "fr-FR",
        author: { "@id": `${siteConfig.url}/#kahina` },
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#kahina`,
        name: `${profile.firstName} ${profile.lastName}`,
        givenName: profile.firstName,
        familyName: profile.lastName,
        jobTitle: "Data Scientist & Data Engineer",
        description: siteConfig.description,
        url: siteConfig.url,
        image: `${siteConfig.url}/opengraph-image`,
        address: { "@type": "PostalAddress", addressLocality: profile.location, addressCountry: "FR" },
        sameAs: [linkedin, github].filter(Boolean),
        alumniOf: [...new Set(education.map((item) => item.school))].map((name) => ({
          "@type": "EducationalOrganization",
          name,
        })),
        knowsAbout: [
          "Data Science",
          "Data Engineering",
          "Intelligence artificielle",
          "IA générative",
          "Retrieval-Augmented Generation (RAG)",
          "LangChain",
          "Machine Learning",
          "Python",
          "SQL",
          "Power BI",
          "Docker",
          "FastAPI",
        ],
      },
    ],
  };

  const contactRows = [
    { icon: "mail" as const, label: profile.contact.email, href: `mailto:${profile.contact.email}` },
    linkedin ? { icon: "linkedin" as const, label: "LinkedIn", href: linkedin } : null,
    github ? { icon: "github" as const, label: github.replace("https://", ""), href: github } : null,
    { icon: "pin" as const, label: `${profile.location}, France`, href: null },
  ].filter((row) => row !== null);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <Hero profile={profile} />

      {/* À propos */}
      <Block id="a-propos" next={{ href: "#competences", label: "Compétences" }}>
        <Reveal>
          <Eyebrow>À propos</Eyebrow>
          <h2 className="text-3xl leading-tight sm:text-4xl">
            Une passion pour la <Highlight>Data</Highlight> et une envie d&apos;apprendre en continu.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-fg-muted">
            En dernière année du Master Expert IA / Data, je combine expertise technique et curiosité pour analyser,
            innover et créer des solutions utiles.
          </p>
          <ul className="mt-10 space-y-6 lg:mt-8 lg:space-y-4">
            {[
              { icon: "graduation" as const, title: "Master Expert IA / Data", detail: "La Plateforme_" },
              { icon: "briefcase" as const, title: "Expérience en Data & IA", detail: "La Communauté · AJC Formation · Le Wagon" },
              { icon: "pin" as const, title: `${profile.location}, France`, detail: null },
            ].map((item) => (
              <li key={item.title} className="group flex items-center gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-rose/15 text-blush-300 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <span>
                  <span className="block font-medium text-fg">{item.title}</span>
                  {item.detail ? <span className="block text-sm text-fg-muted">{item.detail}</span> : null}
                </span>
              </li>
            ))}
          </ul>
          <ButtonLink href="/a-propos" className="mt-10 py-3 pl-6 lg:mt-8">
            En savoir plus
            <ButtonArrow />
          </ButtonLink>
        </Reveal>

        {/* Fenêtre de code stylisée, en guise d'illustration */}
        <Reveal delay={150}>
          <div className="glass group rounded-[1.75rem] p-2 transition-transform duration-500 hover:-rotate-1 hover:scale-[1.02] hover:shadow-2xl hover:shadow-rose/20">
            <div className="flex items-center gap-2 px-4 py-3">
              <span className="size-3 rounded-full bg-rose" />
              <span className="size-3 rounded-full bg-orchid" />
              <span className="size-3 rounded-full bg-violet" />
              <span className="ml-3 text-xs text-fg-subtle">profil.py</span>
            </div>
            <pre className="overflow-x-auto rounded-2xl bg-surface-sunken/80 p-5 font-mono text-xs leading-7 whitespace-pre-wrap sm:p-7 sm:text-sm sm:leading-8 sm:whitespace-pre">
              <code>
                <span className="text-orchid">from</span> <span className="text-fg">kahina</span>{" "}
                <span className="text-orchid">import</span> <span className="text-lilac">DataScientist</span>
                {"\n\n"}
                <span className="text-fg">profil</span> <span className="text-fg-subtle">=</span>{" "}
                <span className="text-lilac">DataScientist</span>
                <span className="text-fg-subtle">(</span>
                {"\n    "}
                <span className="text-blush-300">ville</span>=<span className="text-[#3ddc97]">&quot;Marseille&quot;</span>,
                {"\n    "}
                <span className="text-blush-300">focus</span>=[<span className="text-[#3ddc97]">&quot;IA générative&quot;</span>,{" "}
                <span className="text-[#3ddc97]">&quot;RAG&quot;</span>, <span className="text-[#3ddc97]">&quot;MLOps&quot;</span>],
                {"\n"}
                <span className="text-fg-subtle">)</span>
                {"\n\n"}
                <span className="text-fg">profil</span>.<span className="text-[#7cc4ff]">deployer</span>()
                {"  "}
                <span className="text-fg-subtle"># 30+ utilisateurs au quotidien</span>
              </code>
            </pre>
          </div>
        </Reveal>
      </Block>

      {/* Compétences */}
      <Block id="competences" className="tone-cream" next={{ href: "#projets", label: "Projets" }}>
        <Reveal>
          <Eyebrow>Mes compétences</Eyebrow>
          <h2 className="text-3xl leading-tight sm:text-4xl">
            Un ensemble de compétences <Highlight>techniques</Highlight> au service de vos projets.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-fg-muted">De la manipulation des données à la mise en place de solutions scalables.</p>
          <ul className="mt-10 grid max-w-md grid-cols-3 gap-4 lg:mt-8 lg:max-w-xl lg:grid-cols-6 lg:gap-3">
            {TOOLS.map((tool) => (
              <li key={tool.name}>
                <div
                  data-ripple
                  className="press glass group flex aspect-square flex-col items-center justify-center gap-3 rounded-2xl lg:gap-2 lg:text-xs text-sm font-medium text-fg-soft hover:-translate-y-1.5 hover:border-rose/50 hover:shadow-lg hover:shadow-rose/20"
                >
                  <Icon name={tool.icon} className={cn("size-7 transition-transform duration-300 group-hover:scale-125", tool.color)} />
                  {tool.name}
                </div>
              </li>
            ))}
          </ul>
          <ButtonLink href="/competences" variant="secondary" className="mt-10 py-3 lg:mt-8">
            Toutes mes compétences
            <ButtonArrow />
          </ButtonLink>
        </Reveal>

        {/* Pile de couches 3D : s'écarte au survol */}
        <Reveal delay={150}>
          <div className="stack-3d relative mx-auto grid h-80 max-w-sm place-items-center">
            {[
              { z: "0px", className: "from-violet/80 to-plum-800/80" },
              { z: "40px", className: "from-orchid/80 to-violet/70" },
              { z: "80px", className: "from-rose/90 to-orchid/80" },
            ].map((layer) => (
              <div
                key={layer.z}
                style={{ "--z": layer.z } as CSSProperties}
                className={cn(
                  "layer absolute size-48 rounded-3xl border border-white/20 bg-gradient-to-br shadow-[0_0_40px_rgb(236_72_153/0.35)]",
                  layer.className,
                )}
              />
            ))}
          </div>
        </Reveal>
      </Block>

      {/* Projets */}
      <Block id="projets" next={{ href: "#assistant", label: "Assistant IA" }}>
        <Reveal>
          <Eyebrow>Mes projets</Eyebrow>
          <h2 className="text-3xl leading-tight sm:text-4xl">
            Des projets concrets, pour des solutions <Highlight>réelles</Highlight>.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-fg-muted">
            Découvrez une sélection de mes réalisations, de l&apos;analyse de données au développement de solutions
            intelligentes.
          </p>
          <ButtonLink href="/projets" className="mt-10 py-3 pl-6">
            Voir tous mes projets
            <ButtonArrow />
          </ButtonLink>
        </Reveal>
        <Reveal delay={150}>
          <ProjectCarousel projects={projects} />
        </Reveal>
      </Block>

      {/* Assistant IA */}
      <Block id="assistant" className="tone-cream" next={{ href: "#contact", label: "Contact" }}>
        <Reveal className="text-center lg:text-left">
          <Image
            src="/logo-kh.png"
            alt=""
            width={240}
            height={160}
            className="mx-auto w-48 mix-blend-screen lg:mx-0"
          />
          <h2 className="mt-2 text-3xl sm:text-4xl">{ASSISTANT_NAME}, mon assistante IA</h2>
          <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-fg-muted lg:mx-0">
            Elle répond à vos questions sur mon parcours, mes compétences ou mes projets, en français ou en anglais. Avec humour, mais sans jamais inventer.
          </p>
        </Reveal>
        <Reveal delay={150}>
          <ChatPanel className="glass rounded-[1.75rem]" heightClassName="h-80" />
        </Reveal>
      </Block>

      {/* Contact */}
      <Block id="contact" next={{ href: "#haut", label: "Revenir en haut", direction: "up" }}>
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
          <h2 className="text-3xl leading-tight sm:text-4xl">
            Une question, une <Highlight>collaboration</Highlight>&nbsp;?
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-fg-muted">
            N&apos;hésitez pas à me contacter. Je serai ravie d&apos;échanger avec vous sur vos projets.
          </p>
          <ButtonLink href="/contact" className="mt-10 py-3 pl-6">
            Me contacter
            <ButtonArrow />
          </ButtonLink>
        </Reveal>
        <Reveal delay={150}>
          {/* Logos seuls : le texte est lu par les lecteurs d'écran et affiché en info-bulle */}
          <ul className="glass grid grid-cols-4 gap-4 rounded-[1.75rem] p-6 sm:gap-6 sm:p-8">
            {contactRows.map((row) => {
              const tile =
                "press group grid aspect-square w-full place-items-center rounded-2xl bg-white/5 text-blush-300 ring-1 ring-white/10";
              const icon = <Icon name={row.icon} className="size-8 transition-transform duration-300 group-hover:scale-110 sm:size-9" />;
              return (
                <li key={row.label}>
                  {row.href ? (
                    <a
                      href={row.href}
                      target={row.href.startsWith("http") ? "_blank" : undefined}
                      rel={row.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      title={row.label}
                      data-ripple
                      className={cn(
                        tile,
                        "hover:-translate-y-1.5 hover:bg-gradient-to-br hover:from-rose hover:to-orchid hover:text-white hover:shadow-xl hover:shadow-rose/30 hover:ring-transparent",
                      )}
                    >
                      {icon}
                      <span className="sr-only">{row.label}</span>
                    </a>
                  ) : (
                    <div title={row.label} className={cn(tile, "hover:-translate-y-1.5 hover:text-white")}>
                      {icon}
                      <span className="sr-only">{row.label}</span>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Block>
    </>
  );
}
