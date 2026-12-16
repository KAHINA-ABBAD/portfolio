import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  badge?: ReactNode;
  content?: ReactNode;
}

/**
 * Frise chronologique. `items` va du plus récent au plus ancien.
 * - Sur mobile : liste verticale, la plus récente en haut (comme un CV).
 * - Sur grand écran avec `columns` : frise horizontale qui se lit de gauche à droite,
 *   du plus ancien au plus récent : les points sont reliés par une ligne fléchée vers le plus récent.
 */
export function Timeline({ items, columns }: { items: TimelineItem[]; columns?: 2 | 3 }) {
  const horizontal = columns !== undefined;

  return (
    <div>
      <ol
        className={cn(
          "relative space-y-8 border-l-2 border-line pl-6 sm:pl-8",
          horizontal && "lg:grid lg:gap-x-8 lg:gap-y-10 lg:space-y-0 lg:border-l-0 lg:pl-0",
          columns === 2 && "lg:grid-cols-2",
          columns === 3 && "lg:grid-cols-3",
        )}
      >
        {items.map((item, index) => {
          const latest = index === 0;
          return (
            <li
              key={item.id}
              // Sur la frise horizontale, l'ordre est inversé : le plus ancien en premier.
              style={horizontal ? ({ "--order": items.length - 1 - index } as CSSProperties) : undefined}
              className={cn("relative", horizontal && "lg:order-(--order) lg:pt-6")}
            >
              {horizontal ? (
                // Ligne qui relie ce point au suivant ; sur l'étape la plus récente, elle finit en flèche.
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-0 left-0 hidden h-0.5 rounded-full lg:block",
                    latest ? "right-0 bg-gradient-to-r from-orchid/70 to-rose" : "-right-8 bg-gradient-to-r from-violet/50 to-orchid/70",
                  )}
                >
                  {latest ? (
                    <Icon name="chevronRight" className="absolute -top-[9px] -right-2 size-5 text-rose" />
                  ) : null}
                </span>
              ) : null}
              <span
                className={cn(
                  "absolute top-1.5 -left-[33px] size-4 rounded-full border-4 border-surface bg-gradient-to-br from-blush-400 to-plum-500 ring-2 ring-line sm:-left-[41px]",
                  horizontal && "lg:-top-[7px] lg:left-0",
                  horizontal && latest && "lg:ring-rose lg:shadow-lg lg:shadow-rose/50",
                )}
                aria-hidden
              />
              <p className="text-sm font-semibold text-blush-200">{item.period}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                {item.badge}
              </div>
              <p className="text-sm text-fg-subtle">{item.subtitle}</p>
              {item.content ? <div className="mt-3 text-sm leading-relaxed text-fg-muted">{item.content}</div> : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
