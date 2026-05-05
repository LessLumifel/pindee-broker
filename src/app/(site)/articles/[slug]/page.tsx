import { notFound } from "next/navigation";
import { PageHero } from "@/components/shared/page-hero";
import { RichTextRenderer } from "@/components/shared/rich-text-renderer";
import { getArticleBySlug } from "@/lib/queries";
import { formatThaiDate } from "@/lib/utils";

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="pb-16">
      <PageHero
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
      />
      <section className="section-padding py-0">
        <div className="section-container max-w-4xl">
          <div className="card-base">
            <p className="text-sm text-muted">เผยแพร่เมื่อ {formatThaiDate(article.publishedAt)}</p>
            <div className="mt-8">
              <RichTextRenderer content={article.content} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
