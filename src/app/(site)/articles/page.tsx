import { ArticleCard } from "@/components/shared/article-card";
import { PageHero } from "@/components/shared/page-hero";
import { getAllArticles } from "@/lib/queries";

export default async function ArticlesPage() {
  const articles = await getAllArticles();

  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Knowledge Hub"
        title="บทความและคู่มือประกัน"
        description="ระบบบทความรองรับการจัดหมวด สถานะเผยแพร่ และ SEO field สำหรับต่อยอดสู่ production content workflow"
      />
      <section className="section-padding py-0">
        <div className="section-container grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((article: any) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
}
