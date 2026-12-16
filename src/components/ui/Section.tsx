import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/motion/Reveal";
import { SectionArrow } from "@/components/home/SectionArrow";
import { FitScreen } from "@/components/motion/FitScreen";
import { Container } from "./Container";

type Tone = "default" | "cream";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: string;
  children: ReactNode;
  className?: string;
  tone?: Tone;
  /**
   * Flèche vers la partie suivante (ou "#haut"). Quand elle est donnée, la partie occupe
   * tout l'écran sur ordinateur, contenu centré et flèche visible en bas.
   */
  next?: { href: string; label: string; direction?: "down" | "up" };
}

const toneClasses: Record<Tone, string> = {
  default: "",
  cream: "tone-cream",
};

/** Met un mot du titre en valeur : dégradé rose → magenta. */
export function Highlight({ children }: { children: ReactNode }) {
  return (
    <span className="bg-gradient-to-r from-blush-300 to-orchid bg-clip-text text-transparent">{children}</span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 inline-flex items-center gap-3 text-sm font-medium text-blush-300">
      <span aria-hidden className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  tone = "default",
  next,
}: SectionProps) {
  const headingId = id ? `${id}-title` : undefined;

  const content = (
    <Container>
      {title ? (
        <Reveal
          as="header"
          className={cn("mb-14 max-w-2xl", next && "lg:mb-8")}
        >
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h2 id={headingId} className="text-4xl sm:text-5xl">
            {title}
          </h2>
          {description ? <p className="mt-5 text-lg text-fg-muted">{description}</p> : null}
        </Reveal>
      ) : null}
      {children}
    </Container>
  );

  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn(
        "relative isolate scroll-mt-20",
        "py-20 sm:py-28",
        next && "pb-10 sm:pb-12 lg:flex lg:min-h-[calc(100svh-5rem)] lg:flex-col lg:justify-between lg:pt-10 lg:pb-3",
        toneClasses[tone],
        className,
      )}
    >
      {next ? <FitScreen>{content}</FitScreen> : content}
      {next ? (
        <SectionArrow href={next.href} label={next.label} direction={next.direction} className="mt-16 lg:mt-6" />
      ) : null}
    </section>
  );
}
