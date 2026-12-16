import type { MDXContent } from "mdx/types";
import * as assistantRag from "./assistant-rag-langchain-chromadb.mdx";

/**
 * Liste des articles. Pour en publier un nouveau :
 * 1. créer un fichier `mon-article.mdx` dans ce dossier, qui commence par `export const metadata = { … }`
 *    (même forme que l'article existant) ;
 * 2. l'importer ci-dessous et l'ajouter au tableau ARTICLES avec son slug (= l'adresse /articles/mon-article).
 */

export type ArticleCategory = "Tutoriel" | "Retour d'expérience" | "Astuce";

export interface ArticleMeta {
  title: string;
  description: string;
  /** Date de publication, au format AAAA-MM-JJ. */
  date: string;
  category: ArticleCategory;
  tags: string[];
  /** Temps de lecture estimé, en minutes. */
  readingTime: number;
}

export interface Article extends ArticleMeta {
  slug: string;
  Content: MDXContent;
}

/** Un module MDX : le contenu (export par défaut) et ses métadonnées (`export const metadata`). */
type ArticleModule = { default: MDXContent; metadata: ArticleMeta };

function toArticle(slug: string, module: unknown): Article {
  const { default: Content, metadata } = module as ArticleModule;
  return { slug, Content, ...metadata };
}

const ARTICLES: Article[] = [toArticle("assistant-rag-langchain-chromadb", assistantRag)];

/** Articles du plus récent au plus ancien. */
export function getArticles(): Article[] {
  return [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

/** « 2026-12-16 » → « 16 décembre 2026 ». */
export function formatArticleDate(date: string): string {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${date}T12:00:00`),
  );
}
