"use client";

import type { MouseEvent } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

interface SectionArrowProps {
  /** Ancre de la section visée, ex. "#competences" ; "#haut" remonte en haut de page. */
  href: string;
  /** Texte affiché au survol et lu par les lecteurs d'écran. */
  label: string;
  direction?: "down" | "up";
  className?: string;
}

/**
 * Flèche ronde qui mène à la partie suivante (ou en haut de page).
 * Le défilement doux vient de `scroll-behavior: smooth` sur <html>.
 * « #haut » remonte tout en haut par le code (sans dépendre d'une ancre), même si
 * l'adresse contient déjà #haut.
 */
export function SectionArrow({ href, label, direction = "down", className }: SectionArrowProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (href !== "#haut") return;
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    // Retire l'ancre de l'adresse, pour qu'un rechargement reparte bien du haut.
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  };

  return (
    <div className={cn("flex justify-center", className)}>
      <a
        href={href}
        onClick={handleClick}
        data-ripple
        className="press group relative flex flex-col items-center rounded-full px-4 py-1 text-xs font-medium text-fg-subtle hover:text-white"
      >
        {/* Libellé posé au-dessus de la flèche, hors du flux : il ne prend pas de place à l'écran */}
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-full mb-1 whitespace-nowrap opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          {label}
        </span>
        <span
          className={cn(
            "grid size-11 place-items-center rounded-full ring-1 ring-white/25 transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-rose group-hover:to-orchid group-hover:shadow-lg group-hover:shadow-rose/40 group-hover:ring-transparent",
            direction === "down" && "animate-bounce",
          )}
        >
          <Icon name={direction === "down" ? "chevronDown" : "chevronUp"} className="size-5" />
        </span>
        <span className="sr-only">{label}</span>
      </a>
    </div>
  );
}
