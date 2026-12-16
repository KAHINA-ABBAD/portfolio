import Link from "next/link";
import { formatArticleDate, type Article } from "@/content/articles";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";

/** Carte d'article : catégorie, titre, résumé, date, temps de lecture et sujets. Se soulève au survol. */
export function ArticleCard({ article }: { article: Article }) {
  return (
    <article
      data-ripple
      className="press glass group relative flex h-full flex-col rounded-[2rem] p-7 hover:-translate-y-2 hover:border-rose/40 hover:shadow-2xl hover:shadow-rose/15"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-gradient-to-r from-rose to-orchid px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
          {article.category}
        </span>
        <span className="flex items-center gap-1.5 text-xs text-fg-subtle">
          <Icon name="clock" className="size-4" />
          {article.readingTime} min
        </span>
      </div>

      <h3 className="mt-5 text-xl leading-snug">
        <Link href={`/articles/${article.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
          {article.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">{article.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {article.tags.map((tag, index) => (
          <Tag key={tag} label={tag} index={index} />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
        <time dateTime={article.date} className="text-fg-subtle">
          {formatArticleDate(article.date)}
        </time>
        <span className="flex items-center gap-1 font-semibold text-blush-300 transition-transform duration-300 group-hover:translate-x-1">
          Lire
          <Icon name="chevronRight" className="size-4" />
        </span>
      </div>
    </article>
  );
}
