import { cn } from "@/lib/cn";

/** Pastilles colorées : la couleur tourne selon la position pour varier les tags. */
const palette = [
  "bg-rose/15 text-blush-200 ring-rose/35 hover:bg-rose hover:text-white",
  "bg-violet/20 text-lilac ring-violet/40 hover:bg-violet hover:text-white",
  "bg-orchid/15 text-[#f0abfc] ring-orchid/35 hover:bg-orchid hover:text-white",
];

export function Tag({ label, index = 0, className }: { label: string; index?: number; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset transition-colors duration-200",
        palette[index % palette.length],
        className,
      )}
    >
      {label}
    </span>
  );
}
