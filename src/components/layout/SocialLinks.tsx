import type { SocialLink } from "@/data/types";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

interface SocialLinksProps {
  links: SocialLink[];
  className?: string;
}

/** Chaque réseau prend sa propre couleur au survol. */
const hoverColors: Record<SocialLink["platform"], string> = {
  github: "hover:bg-violet",
  linkedin: "hover:bg-orchid",
  email: "hover:bg-rose",
};

export function SocialLinks({ links, className }: SocialLinksProps) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {links.map((link) => {
        const icon = link.platform === "email" ? "mail" : link.platform;

        if (!link.url) {
          return (
            <li key={link.platform}>
              <span
                className="grid size-10 cursor-not-allowed place-items-center rounded-full bg-surface-muted text-fg-subtle"
                title={`${link.label} : lien à renseigner`}
              >
                <Icon name={icon} className="size-5" />
                <span className="sr-only">{link.label} (lien à renseigner)</span>
              </span>
            </li>
          );
        }

        const external = link.platform !== "email";
        const hover = hoverColors[link.platform];
        return (
          <li key={link.platform}>
            <a
              href={link.url}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              data-ripple
              className={cn("press grid size-10 place-items-center rounded-full bg-surface-muted text-plum-200 hover:-translate-y-1 hover:text-white", hover)}
            >
              <Icon name={icon} className="size-5" />
              <span className="sr-only">{link.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
