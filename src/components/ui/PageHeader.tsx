import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/motion/Reveal";
import { SectionArrow } from "@/components/home/SectionArrow";
import { Container } from "./Container";
import { Eyebrow } from "./Section";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  /** Petite illustration affichée à droite du titre (masquée sur mobile). */
  visual?: ReactNode;
  /** Flèche qui mène à la première partie de la page. */
  next?: { href: string; label: string };
}

/**
 * En-tête des pages intérieures. Sur grand écran, il occupe tout le premier écran
 * (hauteur de la fenêtre moins l'en-tête de 5rem) : la partie suivante n'apparaît
 * donc pas coupée en bas, on y accède par la flèche ou en défilant.
 */
export function PageHeader({ eyebrow, title, description, visual, next }: PageHeaderProps) {
  return (
    <Container
      className={cn(
        "scroll-mt-20 relative grid items-center gap-12 pt-16 pb-12 sm:pt-24",
        visual || next ? "lg:min-h-[calc(100svh-5rem)] lg:pt-6 lg:pb-28" : "sm:pb-6",
        visual ? "lg:grid-cols-[1.25fr_1fr] lg:gap-16" : null,
      )}
    >
      <Reveal className="max-w-3xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="text-4xl leading-tight sm:text-5xl lg:text-[clamp(2.75rem,7svh,3.75rem)]">{title}</h1>
        {description ? <div className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">{description}</div> : null}
      </Reveal>

      {visual ? (
        <Reveal delay={150} className="hidden lg:block">
          {visual}
        </Reveal>
      ) : null}

      {next ? (
        <div className="absolute inset-x-0 bottom-4 hidden lg:block">
          <SectionArrow href={next.href} label={next.label} />
        </div>
      ) : null}
    </Container>
  );
}
