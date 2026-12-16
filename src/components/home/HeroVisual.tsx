import type { CSSProperties } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/** Les trois étapes du métier : de la donnée brute à l'IA. */
const STEPS: { label: string; icon: IconName }[] = [
  { label: "Données", icon: "database" },
  { label: "Analyse", icon: "chart" },
  { label: "IA", icon: "brain" },
];

const CHECKLIST = ["Données préparées", "Modèle entraîné", "Solution déployée"];

const CHIPS = [
  { label: "Python", className: "-top-4 left-6 [animation-delay:-1s]" },
  { label: "Machine Learning", className: "-top-3 right-4 [animation-delay:-3s]" },
  { label: "SQL", className: "bottom-0 right-8 [animation-delay:-5s]" },
];

/**
 * Illustration du hero, volontairement générale : le chemin « données → analyse → IA »,
 * avec des points de données qui circulent, une courbe de tendance et une liste d'étapes.
 * Au survol, la carte pivote légèrement et les étapes s'illuminent.
 */
export function HeroVisual() {
  return (
    <div className="group relative mx-auto w-full max-w-md py-8 lg:[@media(max-height:820px)]:py-2 lg:[@media(max-height:820px)]:[zoom:0.85] lg:[@media(max-height:700px)]:[zoom:0.72]">
      <div aria-hidden className="absolute inset-[10%] rounded-full bg-rose/25 blur-[90px] transition-opacity duration-500 group-hover:opacity-70" />

      {/* Carte principale */}
      <div className="glass relative rounded-[1.75rem] p-7 shadow-2xl shadow-black/40 transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-[1.02]">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 text-sm font-semibold text-fg">
            <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-rose to-orchid text-white">
              <Icon name="sparkles" className="size-4" />
            </span>
            De la donnée à la décision
          </p>
          <span aria-hidden className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-rose/70" />
            <span className="size-2.5 rounded-full bg-orchid/70" />
            <span className="size-2.5 rounded-full bg-violet/70" />
          </span>
        </div>

        {/* Étapes reliées par un flux de données */}
        <div aria-hidden className="mt-7 flex items-center">
          {STEPS.map((step, index) => (
            <div key={step.label} className={cn("flex items-center", index < STEPS.length - 1 && "flex-1")}>
              <div className="flex flex-col items-center gap-2">
                <span
                  style={{ transitionDelay: `${index * 120}ms` } as CSSProperties}
                  className={cn(
                    "grid size-14 place-items-center rounded-2xl transition-all duration-500",
                    index === STEPS.length - 1
                      ? "bg-gradient-to-br from-rose to-orchid text-white shadow-lg shadow-rose/40"
                      : "bg-white/8 text-blush-300 ring-1 ring-white/10 group-hover:bg-gradient-to-br group-hover:from-violet group-hover:to-orchid group-hover:text-white",
                  )}
                >
                  <Icon name={step.icon} className="size-6" />
                </span>
                <span className="text-xs font-semibold text-fg-muted">{step.label}</span>
              </div>
              {index < STEPS.length - 1 ? (
                <span className="relative mx-2 mb-6 h-0.5 flex-1 rounded-full bg-white/10">
                  {[0, 0.8, 1.6].map((delay) => (
                    <span
                      key={delay}
                      style={{ animationDelay: `${delay + index * 0.4}s` } as CSSProperties}
                      className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 animate-flow rounded-full bg-blush-300 shadow-[0_0_8px] shadow-rose"
                    />
                  ))}
                </span>
              ) : null}
            </div>
          ))}
        </div>

        {/* Courbe de tendance */}
        <div aria-hidden className="mt-6 rounded-2xl bg-white/5 p-4">
          <div className="flex items-center justify-between text-xs text-fg-subtle">
            <span>Tendance</span>
            <span className="font-semibold text-blush-300">↗ insights</span>
          </div>
          <svg viewBox="0 0 300 90" className="mt-2 h-20 w-full" fill="none">
            <defs>
              <linearGradient id="hero-line" x1="0" x2="1">
                <stop offset="0" stopColor="#8b3fd9" />
                <stop offset="1" stopColor="#ea3c9c" />
              </linearGradient>
              <linearGradient id="hero-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#ea3c9c" stopOpacity="0.35" />
                <stop offset="1" stopColor="#ea3c9c" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 75 C 40 70, 60 50, 95 55 S 150 30, 185 38 S 250 12, 300 8 L 300 90 L 0 90 Z" fill="url(#hero-area)" />
            <path
              d="M0 75 C 40 70, 60 50, 95 55 S 150 30, 185 38 S 250 12, 300 8"
              stroke="url(#hero-line)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="296" cy="9" r="5" fill="#ea3c9c" className="animate-pulse" />
          </svg>
        </div>
      </div>

      {/* Liste des étapes, flottante */}
      <div className="glass absolute -bottom-2 -left-6 rounded-2xl rounded-bl-sm p-4 shadow-xl shadow-black/40 transition-transform duration-500 group-hover:-translate-x-3 group-hover:translate-y-2 sm:-left-12">
        <ul className="space-y-1.5">
          {CHECKLIST.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm font-medium text-fg">
              <span className="grid size-5 place-items-center rounded-full bg-gradient-to-br from-rose to-orchid text-white">
                <Icon name="check" className="size-3" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Technologies flottantes */}
      {CHIPS.map((chip) => (
        <span
          key={chip.label}
          className={cn(
            "glass absolute animate-float rounded-full px-3 py-1.5 text-xs font-semibold text-fg-soft shadow-lg shadow-black/30 transition-colors duration-300 hover:bg-rose hover:text-white",
            chip.className,
          )}
        >
          {chip.label}
        </span>
      ))}
    </div>
  );
}
