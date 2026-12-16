"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

/** Durée d'affichage de chaque photo, en millisecondes. */
const SLIDE_MS = 4500;

/** « Équateur » → « equateur » : nom du fichier dans /public/images/interets/voyages. */
function slugify(country: string) {
  return country
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
}

const STAMP_STYLES = [
  "border-rose text-blush-300 -rotate-6",
  "border-orchid text-[#f0abfc] rotate-3",
  "border-violet text-lilac -rotate-3",
  "border-blush-300 text-blush-200 rotate-6",
  "border-lilac text-lilac -rotate-2",
];

/**
 * Diaporama « vivant » des pays visités : fondu enchaîné, zoom lent sur chaque photo,
 * barre de progression. Il se met en pause au survol, et un clic sur un tampon
 * affiche le pays choisi. Sans défilement automatique si l'utilisateur réduit les animations.
 */
export function TravelSlideshow({ countries }: { countries: string[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const autoplay = !paused && !reducedMotion && countries.length > 1;

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % countries.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [autoplay, active, countries.length]);

  if (countries.length === 0) return null;

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative h-56 overflow-hidden rounded-2xl ring-1 ring-white/10 lg:h-40">
        {countries.map((country, index) => {
          const isActive = index === active;
          return (
            <div
              key={country}
              aria-hidden={!isActive}
              className={cn(
                "absolute inset-0 transition-opacity duration-1000 ease-in-out",
                isActive ? "opacity-100" : "opacity-0",
              )}
            >
              <Image
                src={`/images/interets/voyages/${slugify(country)}.jpg`}
                alt={`Photo de voyage : ${country}`}
                fill
                sizes="(min-width: 1024px) 34rem, 90vw"
                className={cn("object-cover", isActive && "animate-ken-burns")}
                // La clé change à chaque passage pour relancer le zoom depuis le début.
                key={isActive ? `${country}-${active}` : country}
              />
            </div>
          );
        })}

        {/* Dégradé de lisibilité + nom du pays en cours */}
        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-plum-950/85 via-plum-950/10 to-transparent"
        />
        <p
          aria-live="polite"
          className="absolute bottom-4 left-5 flex items-center gap-2 font-name text-xl font-bold tracking-wide text-white drop-shadow"
        >
          <Icon name="pin" className="size-5 text-blush-300" />
          <span key={active} className="animate-[fade-up_0.6s_ease-out]">
            {countries[active]}
          </span>
        </p>
        <span className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-gradient-to-br from-rose to-orchid text-white shadow-lg shadow-rose/40">
          <Icon name="send" className="size-5" />
        </span>

        {/* Barre de progression (figée pendant la pause) */}
        <span className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
          {autoplay ? (
            <span
              key={active}
              style={{ "--slide-duration": `${SLIDE_MS}ms` } as CSSProperties}
              className="block h-full origin-left animate-progress bg-gradient-to-r from-rose to-orchid"
            />
          ) : null}
        </span>
      </div>

      <ul className="mt-6 flex flex-wrap justify-center gap-3 lg:mt-4">
        {countries.map((country, index) => {
          const isActive = index === active;
          return (
            <li key={country}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={isActive}
                data-ripple
                className={cn(
                  "press inline-flex items-center gap-1.5 rounded-lg border-2 px-3 py-2 text-sm font-bold lg:px-2.5 lg:py-1.5 lg:text-xs tracking-wide uppercase transition-all duration-300 hover:rotate-0 hover:scale-110",
                  isActive
                    ? "scale-110 border-transparent bg-gradient-to-r from-rose to-orchid text-white shadow-lg shadow-rose/30"
                    : cn("border-dashed", STAMP_STYLES[index % STAMP_STYLES.length]),
                )}
              >
                <Icon name="pin" className="size-4" />
                {country}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
