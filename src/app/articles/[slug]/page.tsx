import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink, ButtonArrow } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { formatArticleDate, getArticleBySlug, getArticles } from "@/content/articles";
import { jsonLd, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article introuvable" };
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/articles/${article.slug}`,
    type: "article",
    publishedTime: article.date,
    tags: article.tags,
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  // Articles voisins (liste du plus récent au plus ancien).
  const articles = getArticles();
  const position = articles.findIndex((item) => item.slug === article.slug);
  const newer = articles[position - 1];
  const older = articles[position + 1];
  const { Content } = article;

  // Données structurées : Google comprend qu'il s'agit d'un article écrit par Kahina.
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    inLanguage: "fr-FR",
    keywords: article.tags.join(", "),
    url: `${siteConfig.url}/articles/${article.slug}`,
    author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <Container className="pt-16 pb-24 sm:pt-20">
        <div className="mx-auto max-w-3xl">
        <Link
          href="/articles"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-subtle hover:text-blush-300"
        >
          <Icon name="chevronLeft" className="size-4" />
          Tous les articles
        </Link>

        <header className="mt-8 border-b border-white/10 pb-10">
          <span className="rounded-full bg-gradient-to-r from-rose to-orchid px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
            {article.category}
          </span>
          <h1 className="mt-5 text-4xl leading-tight sm:text-5xl">{article.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-fg-muted">{article.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-fg-subtle">
            <span className="flex items-center gap-1.5">
              <Icon name="calendar" className="size-4" />
              <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
            </span>
            <span className="flex items-center gap-1.5">
              <Icon name="clock" className="size-4" />
              {article.readingTime} min de lecture
            </span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {article.tags.map((tag, index) => (
              <Tag key={tag} label={tag} index={index} />
            ))}
          </div>
        </header>

        <div className="article-content mt-10">
          <Content />
        </div>

        {newer || older ? (
          <nav aria-label="Autres articles" className="mt-16 grid gap-4 sm:grid-cols-2">
            {older ? (
              <Link href={`/articles/${older.slug}`} className="press glass rounded-2xl p-5 hover:border-rose/40">
                <span className="text-xs text-fg-subtle">← Article précédent</span>
                <span className="mt-1 block font-semibold text-fg">{older.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {newer ? (
              <Link href={`/articles/${newer.slug}`} className="press glass rounded-2xl p-5 text-right hover:border-rose/40">
                <span className="text-xs text-fg-subtle">Article suivant →</span>
                <span className="mt-1 block font-semibold text-fg">{newer.title}</span>
              </Link>
            ) : null}
          </nav>
        ) : null}

        <aside className="glass mt-16 flex flex-col items-start gap-5 rounded-[2rem] p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-semibold text-fg">Une question sur cet article&nbsp;?</p>
            <p className="mt-1 text-sm text-fg-muted">Je réponds volontiers, ou on en parle autour d&apos;un projet.</p>
          </div>
          <ButtonLink href="/contact" className="shrink-0 py-3 pl-6">
            Me contacter
            <ButtonArrow />
          </ButtonLink>
        </aside>
        </div>
      </Container>
    </article>
  );
}
