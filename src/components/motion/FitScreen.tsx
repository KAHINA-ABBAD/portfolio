"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Hauteur réservée hors contenu : en-tête du site (5rem), marges de la partie et flèche. */
const RESERVED_PX = 80 + 40 + 12 + 80;
const MIN_ZOOM = 0.6;

/**
 * Sur ordinateur, réduit le contenu d'une partie juste assez pour qu'il tienne en entier
 * dans la fenêtre avec sa flèche, quelle que soit la hauteur de l'écran. Recalculé au
 * redimensionnement et quand le contenu change (images chargées, diaporama…).
 * Sur mobile, rien ne change : la page défile normalement.
 */
export function FitScreen({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    let frame = 0;

    const fit = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!desktop.matches) {
          element.style.zoom = "";
          return;
        }
        // Mesure à taille réelle, puis applique le zoom nécessaire.
        element.style.zoom = "1";
        const natural = element.scrollHeight;
        const available = window.innerHeight - RESERVED_PX;
        const zoom = Math.max(MIN_ZOOM, Math.min(1, available / natural));
        element.style.zoom = zoom < 0.995 ? String(zoom) : "1";
      });
    };

    fit();
    window.addEventListener("resize", fit);
    desktop.addEventListener("change", fit);
    // Les cartes et images peuvent changer de taille après le premier affichage.
    // (Le zoom est remis à 1 puis recalculé dans la même image : pas de boucle.)
    const observer = new ResizeObserver(fit);
    for (const child of Array.from(element.children)) observer.observe(child);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", fit);
      desktop.removeEventListener("change", fit);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={cn("w-full lg:my-auto", className)}>
      {children}
    </div>
  );
}
