"use client";

import { useEffect } from "react";

/**
 * Pose une onde à l'endroit du clic sur tout élément portant l'attribut data-ripple.
 * Un seul écouteur pour tout le site : les composants restent des composants serveur.
 */
export function ClickRipple() {
  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-ripple]");
      if (!target) return;

      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2.2;
      const dot = document.createElement("span");
      dot.className = "ripple-dot";
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${event.clientX - rect.left}px`;
      dot.style.top = `${event.clientY - rect.top}px`;
      target.appendChild(dot);
      dot.addEventListener("animationend", () => dot.remove(), { once: true });
    }

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return null;
}
