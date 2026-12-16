import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary";

/** Chaque variante change de couleur au survol : le bouton « réagit » visiblement. */
export const buttonStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-rose to-orchid text-white shadow-lg shadow-rose/30 hover:shadow-xl hover:shadow-rose/50 hover:brightness-110",
  secondary: "text-fg ring-1 ring-inset ring-white/25 hover:bg-white/10 hover:ring-blush-300",
};

export const buttonBase =
  "press inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60";

/** Chevron qui glisse au survol du bouton parent (.group). */
export function ButtonArrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "-mr-1 grid size-5 place-items-center transition-transform duration-300 group-hover:translate-x-1",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
        <path d="M9 6l6 6-6 6" />
      </svg>
    </span>
  );
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
  download?: boolean;
}

export function ButtonLink({ href, children, variant = "primary", className, external, download }: ButtonLinkProps) {
  const classes = cn(buttonBase, buttonStyles[variant], "group", className);

  if (external || download) {
    return (
      <a
        href={href}
        data-ripple
        className={classes}
        download={download ? "" : undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} data-ripple className={classes}>
      {children}
    </Link>
  );
}
