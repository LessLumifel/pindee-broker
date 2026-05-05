import Link from "next/link";
import type { Article } from "@prisma/client";
import { formatThaiDate } from "@/lib/utils";

type ArticleCardProps = {
  article: Pick<Article, "title" | "slug" | "excerpt" | "category" | "publishedAt">;
};

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="card-base h-full">
      <p className="text-sm font-semibold text-primary">{article.category}</p>
      <h3 className="mt-3 text-xl font-semibold text-foreground">{article.title}</h3>
      <p className="mt-4 text-sm leading-7 text-muted">{article.excerpt}</p>
      <div className="mt-6 flex items-center justify-between gap-4 text-sm text-muted">
        <span>{formatThaiDate(article.publishedAt)}</span>
        <Link href={`/articles/${article.slug}`} className="font-semibold text-primary">
          อ่านต่อ
        </Link>
      </div>
    </article>
  );
}
