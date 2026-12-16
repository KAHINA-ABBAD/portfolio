import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentProps } from "react";

/**
 * Composants utilisés pour afficher les articles MDX (fichier exigé par @next/mdx).
 * Le style du texte (titres, listes, code…) est dans la classe `.article-content` de globals.css.
 */
const components: MDXComponents = {
  // Liens internes avec next/link ; liens externes ouverts dans un nouvel onglet.
  a: ({ href = "", children, ...props }: ComponentProps<"a">) =>
    href.startsWith("/") || href.startsWith("#") ? (
      <Link href={href} {...props}>
        {children}
      </Link>
    ) : (
      <a href={href} target="_blank" rel="noreferrer" {...props}>
        {children}
      </a>
    ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
