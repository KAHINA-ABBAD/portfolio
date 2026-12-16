"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface RevealProps {
  children: ReactNode;
  /** Délai d'apparition en millisecondes, utile pour un effet en cascade */
  delay?: number;
  as?: ElementType;
  className?: string;
}

/**
 * Fait apparaître son contenu lorsqu'il entre dans la fenêtre.
 *
 * Le contenu est VISIBLE par défaut (HTML envoyé par le serveur) : rien n'est caché en
 * attendant le JavaScript, ce qui compte beaucoup sur téléphone. Une fois la page prête,
 * seuls les blocs encore sous l'écran sont masqués (data-state="hidden"), puis révélés
 * en douceur quand on les approche (data-state="shown"). Animation 100 % CSS (.reveal).
 */
export function Reveal({ children, delay = 0, as: Tag = "div", className }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    // Déjà à l'écran (ou au-dessus) : on n'y touche pas, pas de clignotement.
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    node.dataset.state = "hidden";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.dataset.state = "shown";
          observer.disconnect();
        }
      },
      // Déclenche dès que le bloc approche de l'écran (20 % de marge sous la fenêtre).
      { threshold: 0, rootMargin: "0px 0px 20% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={cn("reveal", className)} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}
