import type { MetadataRoute } from "next";
import { getArticles } from "@/content/articles";
import { getProjects } from "@/lib/content";
import { siteConfig } from "@/lib/site";

/** Plan du site lu par Google (/sitemap.xml) : toutes les pages, projets et articles. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const articles = getArticles();
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: siteConfig.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/a-propos`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/competences`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/projets`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/articles`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteConfig.url}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${siteConfig.url}/assistant`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];

  return [
    ...pages,
    ...projects.map((project) => ({
      url: `${siteConfig.url}/projets/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...articles.map((article) => ({
      url: `${siteConfig.url}/articles/${article.slug}`,
      lastModified: new Date(article.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
