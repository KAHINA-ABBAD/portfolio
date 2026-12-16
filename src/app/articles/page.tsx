import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/components/motion/Reveal";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ArticlesVisual } from "@/components/headers/PageVisuals";
import { PageHeader } from "@/components/ui/PageHeader";
import { Highlight, Section } from "@/components/ui/Section";
import { getArticles } from "@/content/articles";

export const metadata: Metadata = pageMetadata({
  title: "Articles et tutoriels Data & IA",
  description:
    "Tutoriels et retours d'expérience en data science et IA par Kahina HINNI : RAG, LangChain, machine learning, Python.",
  path: "/articles",
});

export default function ArticlesPage() {
  const articles = getArticles();

  return (
    <>
      <PageHeader
        eyebrow="Articles"
        title={
          <>
            Ce que j&apos;apprends, <Highlight>expliqué</Highlight> simplement.
          </>
        }
        description={<p>Tutoriels et retours d&apos;expérience en data et en IA, tirés de mes projets.</p>}
        visual={<ArticlesVisual />}
        next={{ href: "#liste-articles", label: "Les articles" }}
      />
      <Section
        id="liste-articles"
        eyebrow="À lire"
        title="Tous les articles"
        next={{ href: "#haut", label: "Revenir en haut", direction: "up" }}
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <Reveal key={article.slug} delay={index * 120} className="h-full">
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
