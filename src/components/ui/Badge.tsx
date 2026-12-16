import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "neutral" | "accent" | "plum";

const variants: Record<BadgeVariant, string> = {
  neutral: "bg-surface-muted text-fg-soft ring-line",
  accent: "bg-rose/15 text-blush-200 ring-rose/35",
  plum: "bg-violet/20 text-lilac ring-violet/40",
};

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({ children, variant = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
