import type { Metadata } from "next";
import { siteConfig } from "./site";

interface PageSeo {
  title?: string;
  description: string;
  /** Chemin de la page, ex. "/a-propos" : sert d'adresse canonique pour Google. */
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  tags?: string[];
}

/** Métadonnées complètes d'une page : titre, description, URL canonique, aperçu de partage. */
export function pageMetadata({ title, description, path, type = "website", publishedTime, tags }: PageSeo): Metadata {
  // Même forme que le modèle de titre du layout : « Page · Kahina HINNI, Ingénieure Data & IA ».
  const fullTitle = title ? `${title} · ${siteConfig.name}, ${siteConfig.shortJobTitle}` : siteConfig.title;
  // Image d'aperçu générée par app/opengraph-image.tsx, partagée par toutes les pages.
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.title }];
  return {
    title: title ?? { absolute: siteConfig.title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: "fr_FR",
      type,
      images,
      ...(type === "article" ? { publishedTime, authors: [siteConfig.name], tags } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

/** Sérialise des données structurées schema.org pour une balise <script type="application/ld+json">. */
export function jsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
