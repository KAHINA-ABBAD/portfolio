import type { Profile } from "@/data/types";
import { Reveal } from "@/components/motion/Reveal";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { ButtonArrow, ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { HeroVisual } from "./HeroVisual";
import { SectionArrow } from "./SectionArrow";

/** Accueil : présentation à gauche, illustration du tableau de bord de l'assistant IA à droite. */
export function Hero({ profile }: { profile: Profile }) {
  // Sur ordinateur, le hero tient dans la hauteur de l'écran (moins la barre de navigation)
  return (
    <Container className="scroll-mt-20 relative grid grid-cols-1 items-center gap-16 pt-10 pb-20 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-6 lg:pb-20">
      <div>
        <Reveal>
          <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-fg-soft">
            <span className="size-2 rounded-full bg-rose shadow-[0_0_10px_var(--color-rose)]" />
            {profile.headline.split("|")[0]?.trim()}
          </p>
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-7 font-display text-2xl font-semibold text-fg">Bonjour, je suis</p>
          <h1 className="group mt-2 font-name text-5xl leading-[1.05] font-extrabold tracking-[-0.03em] sm:text-6xl lg:text-[clamp(3rem,8svh,4.5rem)]">
            <span className="inline-block transition-[letter-spacing] duration-500 group-hover:tracking-[0.01em]">
              {profile.firstName}
            </span>{" "}
            <span className="name-gradient inline-block">{profile.lastName}</span>
          </h1>
          <p className="mt-5 font-display text-xl font-semibold text-fg">
            Transformons les données en solutions intelligentes.
          </p>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-4 max-w-lg leading-relaxed text-fg-muted">
            Passionnée par la Data, l&apos;Intelligence Artificielle et l&apos;innovation, je conçois des solutions
            performantes et utiles.
          </p>
        </Reveal>

        <Reveal delay={300} className="mt-8 flex flex-wrap gap-4">
          <ButtonLink href="/a-propos" className="py-3 pl-6">
            Découvrir mon parcours
            <ButtonArrow />
          </ButtonLink>
          <ButtonLink href="/projets" variant="secondary" className="py-3">
            Voir mes projets
          </ButtonLink>
        </Reveal>

        <Reveal delay={400} className="mt-8 flex items-center gap-4">
          <span aria-hidden className="h-px w-10 bg-white/30" />
          <SocialLinks links={profile.socials} />
        </Reveal>
      </div>

      <Reveal delay={200} className="relative px-6 sm:px-10">
        <HeroVisual />
      </Reveal>

      {/* Flèche vers la section suivante (défilement doux, géré par scroll-behavior: smooth) */}
      <div className="absolute inset-x-0 bottom-2 hidden lg:block">
        <SectionArrow href="#a-propos" label="À propos" />
      </div>
    </Container>
  );
}
