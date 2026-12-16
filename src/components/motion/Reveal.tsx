"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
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
 * Animation 100 % CSS (classe .reveal) : IntersectionObserver ne fait que poser data-visible.
 */
export function Reveal({ children, delay = 0, as: Tag = "div", className }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // Déclenche dès que le bloc approche de l'écran (20 % de marge sous la fenêtre) :
      // le contenu est déjà affiché quand il arrive en vue, jamais à moitié vide.
      { threshold: 0, rootMargin: "0px 0px 20% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-visible={visible}
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
