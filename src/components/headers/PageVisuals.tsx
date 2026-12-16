import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ASSISTANT_NAME } from "@/lib/chat/persona";

/*
 * Petites illustrations des en-têtes de pages, dessinées en code dans le style du site
 * (cartes en verre, dégradés rose → orchidée). Elles réagissent au survol.
 */

/* ---------- À propos : le parcours en 4 étapes ---------- */

const PATH_STEPS: { year: string; label: string; icon: IconName }[] = [
  { year: "2012", label: "Mathématiques & informatique", icon: "graduation" },
  { year: "2015", label: "Ingénierie logicielle", icon: "code" },
  { year: "2022", label: "Data Science", icon: "database" },
  { year: "2025", label: "IA en production", icon: "brain" },
];

export function AboutVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="glass glow rounded-[1.75rem] p-7">
        <p className="text-xs font-semibold tracking-widest text-fg-subtle uppercase">Mon parcours</p>
        <ol className="relative mt-6 space-y-5">
          {/* Fil du parcours */}
          <span
            aria-hidden
            className="absolute top-5 bottom-5 left-5 w-0.5 bg-gradient-to-b from-violet via-orchid to-rose"
          />
          {PATH_STEPS.map((step, index) => {
            const last = index === PATH_STEPS.length - 1;
            return (
              <li key={step.year} className="group/step relative flex items-center gap-4">
                <span
                  className={cn(
                    "relative grid size-10 shrink-0 place-items-center rounded-full ring-1 transition-transform duration-300 group-hover/step:scale-110",
                    last
                      ? "bg-gradient-to-br from-rose to-orchid text-white shadow-lg shadow-rose/40 ring-transparent"
                      : "bg-surface-muted text-blush-300 ring-white/15",
                  )}
                >
                  <Icon name={step.icon} className="size-5" />
                  {last ? <span className="absolute inset-0 animate-ping rounded-full bg-rose/30" /> : null}
                </span>
                <div className="transition-transform duration-300 group-hover/step:translate-x-1">
                  <p className="text-xs font-semibold text-blush-300">{step.year}</p>
                  <p className={cn("font-semibold", last ? "text-white" : "text-fg-soft")}>{step.label}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <span className="absolute -top-4 -right-3 rotate-6 rounded-full bg-gradient-to-r from-rose to-orchid px-4 py-2 text-sm font-bold text-white shadow-lg shadow-rose/30 transition-transform duration-300 hover:rotate-0 hover:scale-105">
        30+ salariés
      </span>
    </div>
  );
}

/* ---------- Compétences : outils en orbite autour du cerveau ---------- */

const ORBIT_TOOLS = ["Python", "SQL", "LangChain", "Docker", "FastAPI", "Power BI"];

export function SkillsVisual() {
  return (
    <div aria-hidden className="group relative mx-auto aspect-square w-full max-w-sm">
      <span className="absolute inset-[12%] rounded-full border border-dashed border-white/15" />
      <span className="absolute inset-[30%] rounded-full border border-white/10" />

      {/* Anneau qui tourne ; chaque étiquette tourne en sens inverse pour rester droite */}
      <div className="absolute inset-[12%] animate-orbit group-hover:[animation-play-state:paused]">
        {ORBIT_TOOLS.map((tool, index) => {
          const angle = (index / ORBIT_TOOLS.length) * 2 * Math.PI;
          return (
            <span
              key={tool}
              style={
                {
                  left: `${50 + 50 * Math.cos(angle)}%`,
                  top: `${50 + 50 * Math.sin(angle)}%`,
                } as CSSProperties
              }
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <span className="glass block animate-orbit rounded-full px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap text-fg-soft [animation-direction:reverse] group-hover:[animation-play-state:paused]">
                {tool}
              </span>
            </span>
          );
        })}
      </div>

      <span className="absolute inset-[36%] grid place-items-center rounded-full bg-gradient-to-br from-rose to-orchid text-white shadow-2xl shadow-rose/40 transition-transform duration-500 group-hover:scale-110">
        <Icon name="brain" className="size-12" />
      </span>
    </div>
  );
}

/* ---------- Projets : cartes en éventail ---------- */

const FAN = [
  {
    rotate:
      "-translate-x-16 translate-y-6 -rotate-12 group-hover:-translate-x-20 group-hover:-rotate-[18deg] xl:-translate-x-24 xl:group-hover:-translate-x-32",
    gradient: "from-violet to-plum-800",
    icon: "chart" as const,
  },
  { rotate: "group-hover:-translate-y-4 group-hover:scale-105", gradient: "from-orchid to-violet", icon: "bolt" as const },
  {
    rotate:
      "translate-x-16 translate-y-6 rotate-12 group-hover:translate-x-20 group-hover:rotate-[18deg] xl:translate-x-24 xl:group-hover:translate-x-32",
    gradient: "from-rose to-orchid",
    icon: "brain" as const,
  },
];

export function ProjectsVisual({ titles }: { titles: string[] }) {
  // La carte du milieu (au premier plan) reçoit le premier projet.
  const order = [titles[1], titles[0], titles[2]];

  return (
    <div aria-hidden className="group relative mx-auto h-80 w-full max-w-md">
      {FAN.map((card, index) => (
        <div
          key={index}
          className={cn(
            "absolute top-6 left-1/2 w-48 -ml-24 origin-bottom xl:w-56 xl:-ml-28 rounded-[1.5rem] border border-white/10 bg-surface-raised p-3 shadow-2xl shadow-black/50 transition-transform duration-500",
            card.rotate,
            index === 1 && "z-10",
          )}
        >
          <div className={cn("grid h-28 place-items-center rounded-2xl bg-gradient-to-br", card.gradient)}>
            <Icon name={card.icon} className="size-10 text-white/90" />
          </div>
          <p className="mt-3 line-clamp-2 px-1 text-sm font-semibold text-fg-soft">{order[index] ?? "Projet data"}</p>
          <div className="mt-3 flex gap-1.5 px-1 pb-1">
            <span className="h-2 w-12 rounded-full bg-white/15" />
            <span className="h-2 w-8 rounded-full bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Assistant : conversation en cours ---------- */

export function AssistantVisual() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-md">
      <div className="glass glow space-y-4 rounded-[1.75rem] p-6">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-rose to-orchid text-white">
            <Icon name="sparkles" className="size-5" />
          </span>
          <div>
            <p className="font-semibold text-white">{ASSISTANT_NAME} · assistante de Kahina</p>
            <p className="flex items-center gap-1.5 text-xs text-fg-subtle">
              <span className="size-2 rounded-full bg-emerald-400" /> En ligne
            </p>
          </div>
        </div>
        <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-gradient-to-r from-rose to-orchid px-4 py-2.5 text-sm text-white">
          Raconte-moi une blague&nbsp;!
        </p>
        <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-surface-muted px-4 py-2.5 text-sm text-fg-soft">
          Une requête SQL entre dans un bar et demande à deux tables&nbsp;: «&nbsp;Je peux faire une jointure&nbsp;?&nbsp;»
        </p>
        <p className="flex w-fit gap-1.5 rounded-2xl rounded-bl-md bg-surface-muted px-4 py-3.5">
          {[0, 150, 300].map((delay) => (
            <span
              key={delay}
              style={{ animationDelay: `${delay}ms` } as CSSProperties}
              className="size-2 animate-bounce rounded-full bg-blush-300"
            />
          ))}
        </p>
      </div>
      <span className="absolute -top-4 -right-3 rotate-6 rounded-full bg-surface-raised px-4 py-2 text-sm font-semibold text-blush-300 ring-1 ring-white/15">
        RAG · LangChain
      </span>
    </div>
  );
}

/* ---------- Contact : avion en papier ---------- */

const CONTACT_ICONS: IconName[] = ["mail", "linkedin", "github"];

export function ContactVisual() {
  return (
    <div aria-hidden className="group relative mx-auto h-72 w-full max-w-md">
      <svg viewBox="0 0 400 260" className="absolute inset-0 h-full w-full" fill="none">
        <defs>
          <linearGradient id="vol-contact" x1="0" x2="1">
            <stop offset="0" stopColor="#8b3fd9" />
            <stop offset="1" stopColor="#ea3c9c" />
          </linearGradient>
        </defs>
        <path
          d="M30 220 C 110 120, 60 60, 170 80 S 300 170, 360 50"
          stroke="url(#vol-contact)"
          strokeWidth="2.5"
          strokeDasharray="7 9"
          strokeLinecap="round"
          className="transition-[stroke-dashoffset] duration-[2s] ease-out group-hover:[stroke-dashoffset:-120]"
        />
      </svg>
      <span className="absolute top-4 right-4 grid size-16 animate-float place-items-center rounded-2xl bg-gradient-to-br from-rose to-orchid text-white shadow-2xl shadow-rose/40 transition-transform duration-700 group-hover:translate-x-3 group-hover:-translate-y-3">
        <Icon name="send" className="size-8" />
      </span>
      <div className="glass absolute bottom-2 left-2 flex gap-3 rounded-2xl p-3">
        {CONTACT_ICONS.map((icon) => (
          <span
            key={icon}
            className="grid size-12 place-items-center rounded-xl bg-surface-muted text-blush-300 transition-transform duration-300 group-hover:-translate-y-1"
          >
            <Icon name={icon} className="size-6" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Articles : pile de pages de tutoriel ---------- */

export function ArticlesVisual() {
  return (
    <div aria-hidden className="group relative mx-auto h-80 w-full max-w-md">
      {/* Pages du dessous, qui s'écartent au survol */}
      <div className="absolute inset-x-10 top-10 h-60 rotate-6 rounded-[1.5rem] border border-white/10 bg-surface-muted transition-transform duration-500 group-hover:translate-x-6 group-hover:rotate-12" />
      <div className="absolute inset-x-8 top-6 h-60 -rotate-3 rounded-[1.5rem] border border-white/10 bg-surface-raised transition-transform duration-500 group-hover:-translate-x-6 group-hover:-rotate-6" />

      {/* Page du dessus : un tutoriel avec un bloc de code */}
      <div className="glass glow absolute inset-x-4 top-2 rounded-[1.5rem] p-6 transition-transform duration-500 group-hover:-translate-y-2">
        <div className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-rose to-orchid text-white">
            <Icon name="book" className="size-5" />
          </span>
          <span className="rounded-full bg-rose/15 px-2.5 py-1 text-[11px] font-bold tracking-wider text-blush-300 uppercase">
            Tutoriel
          </span>
        </div>
        <p className="mt-4 font-semibold text-white">Construire un assistant RAG</p>
        <div className="mt-3 space-y-2">
          <span className="block h-2 w-full rounded-full bg-white/15" />
          <span className="block h-2 w-4/5 rounded-full bg-white/10" />
        </div>
        <pre className="mt-4 rounded-xl bg-surface-sunken/80 p-3 font-mono text-[11px] leading-5">
          <span className="text-orchid">from</span> <span className="text-fg">langchain_chroma</span>{" "}
          <span className="text-orchid">import</span> <span className="text-lilac">Chroma</span>
          {"\n"}
          <span className="text-fg">base</span> = <span className="text-lilac">Chroma</span>.
          <span className="text-[#7cc4ff]">from_documents</span>(…)
        </pre>
      </div>
    </div>
  );
}
