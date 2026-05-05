import Link from "next/link";
import { FaqList } from "@/components/shared/faq-list";
import { ProductCard } from "@/components/shared/product-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { buildProductHref } from "@/lib/product-routes";
import { getProductContent, parseProductList } from "@/lib/queries";

type ProductRecord = {
  slug: string;
  title: string;
  excerpt: string;
  description: string;
  coverageDetails: string;
  eligibility: string;
  requiredDocuments: string;
  exclusions: string;
  startingPrice: string;
  category?: { slug: string } | null;
};

type ProductDetailProps = {
  product: ProductRecord;
  relatedProducts: Array<{
    slug: string;
    title: string;
    excerpt: string;
    startingPrice: string;
    isFeatured?: boolean;
    category?: { slug: string } | null;
  }>;
};

function renderList(items: string[]) {
  return (
    <ul className="space-y-3 text-sm leading-7 text-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2 h-2 w-2 rounded-full bg-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProductDetail({ product, relatedProducts }: ProductDetailProps) {
  const content = getProductContent(product.slug);
  const coverage = parseProductList(product.coverageDetails);
  const eligibility = parseProductList(product.eligibility);
  const requiredDocuments = parseProductList(product.requiredDocuments);
  const exclusions = parseProductList(product.exclusions);

  return (
    <div className="space-y-16 pb-16">
      <section className="section-padding pt-10">
        <div className="section-container grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="glass-card rounded-[2rem] border border-white/60 px-6 py-10 sm:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Insurance Product
            </p>
            <h1 className="headline mt-4 text-4xl font-semibold text-foreground sm:text-5xl">
              {product.title}
            </h1>
            <p className="mt-5 text-base leading-8 text-muted">{product.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/quote/car"
                className="inline-flex h-11 items-center justify-center rounded-2xl bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-strong"
              >
                ขอใบเสนอราคา
              </Link>
              <Link
                href="https://line.me/R/ti/p/@lumifelbroker"
                className="inline-flex h-11 items-center justify-center rounded-2xl border border-border bg-white px-5 text-sm font-semibold text-foreground hover:border-primary hover:text-primary"
              >
                คุยผ่าน LINE
              </Link>
            </div>
          </div>
          <div className="card-base">
            <p className="text-sm text-muted">ราคาเริ่มต้น</p>
            <p className="headline mt-3 text-4xl font-semibold text-foreground">
              {product.startingPrice}
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              ราคาเป็น placeholder สำหรับ MVP นี้ โดยเบี้ยจริงขึ้นกับข้อมูลรถ ประวัติเคลม และเงื่อนไขของบริษัทประกัน
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding py-0">
        <div className="section-container grid gap-6 lg:grid-cols-2">
          <div className="card-base">
            <h2 className="text-2xl font-semibold text-foreground">จุดเด่นความคุ้มครอง</h2>
            <div className="mt-5">{renderList(coverage)}</div>
          </div>
          <div className="card-base">
            <h2 className="text-2xl font-semibold text-foreground">คุณสมบัติผู้สมัคร</h2>
            <div className="mt-5">{renderList(eligibility)}</div>
          </div>
          <div className="card-base">
            <h2 className="text-2xl font-semibold text-foreground">เอกสารที่ใช้</h2>
            <div className="mt-5">{renderList(requiredDocuments)}</div>
          </div>
          <div className="card-base">
            <h2 className="text-2xl font-semibold text-foreground">ข้อยกเว้นสำคัญ</h2>
            <div className="mt-5">{renderList(exclusions)}</div>
          </div>
        </div>
      </section>

      {content?.faq?.length ? (
        <section className="section-padding py-0">
          <div className="section-container">
            <SectionHeading
              eyebrow="FAQ"
              title="คำถามที่พบบ่อย"
              description="สรุปคำถามพื้นฐานก่อนส่งคำขอเพื่อช่วยให้คุณเตรียมข้อมูลได้ครบ"
            />
            <div className="mt-8">
              <FaqList items={content.faq} />
            </div>
          </div>
        </section>
      ) : null}

      {relatedProducts.length ? (
        <section className="section-padding py-0">
          <div className="section-container">
            <SectionHeading
              eyebrow="Related"
              title="แผนที่เกี่ยวข้อง"
              description="สำรวจแผนหรือบริการใกล้เคียงเพื่อเปรียบเทียบความคุ้มครองและงบประมาณ"
            />
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item.slug}
                  product={{
                    ...item,
                    href: buildProductHref(item.slug, item.category?.slug),
                  }}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
