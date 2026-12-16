import type { IconName } from "@/components/ui/Icon";

export interface NavItem {
  href: string;
  label: string;
  icon: IconName;
}

export const siteConfig = {
  name: "Kahina HINNI",
  /** Adresse publique du site : sert aux liens absolus (partages, sitemap, Google). */
  url: "https://www.kahinahinni.fr",
  /** Métier affiché partout (titres, aperçus de partage, données pour Google). */
  jobTitle: "Ingénieure Data & Intelligence Artificielle",
  shortJobTitle: "Ingénieure Data & IA",
  title: "Kahina HINNI — Ingénieure Data & Intelligence Artificielle à Marseille",
  description:
    "Kahina HINNI, Ingénieure Data & Intelligence Artificielle à Marseille : IA générative, assistant RAG déployé en production, machine learning, Python et data engineering.",
  keywords: [
    "Kahina HINNI",
    "Ingénieure Data",
    "Ingénieure IA",
    "Ingénieure Data IA Marseille",
    "Data Scientist",
    "Data Engineer",
    "Data Analyst",
    "Data Scientist Marseille",
    "Data Engineer Marseille",
    "Intelligence artificielle",
    "IA générative",
    "RAG",
    "LangChain",
    "Machine Learning",
    "Python",
    "Portfolio data",
  ],
  nav: [
    { href: "/", label: "Accueil", icon: "home" },
    { href: "/a-propos", label: "À propos", icon: "user" },
    { href: "/competences", label: "Compétences", icon: "layers" },
    { href: "/projets", label: "Projets", icon: "folder" },
    { href: "/articles", label: "Articles", icon: "book" },
    { href: "/assistant", label: "Assistant IA", icon: "sparkles" },
  ] satisfies NavItem[],
} as const;
