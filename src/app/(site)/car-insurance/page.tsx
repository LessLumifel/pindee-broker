import { ProductCard } from "@/components/shared/product-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { getPublishedProducts } from "@/lib/queries";
import { buildProductHref } from "@/lib/product-routes";

export default async function CarInsurancePage() {
  const products = await getPublishedProducts();
  const carProducts = products.filter((product: any) => product.category?.slug === "car-insurance");

  return (
    <div className="space-y-12 pb-16">
      <section className="section-padding pt-10">
        <div className="section-container glass-card rounded-[2rem] border border-white/60 px-6 py-10 sm:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Car Insurance
          </p>
          <h1 className="headline mt-4 text-4xl font-semibold text-foreground sm:text-5xl">
            ประกันรถยนต์ทุกประเภทในหน้าเดียว
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-muted">
            ครอบคลุมชั้น 1, 2+, 3+, EV, รถจักรยานยนต์ รถตู้ แท็กซี่ และรถบรรทุก พร้อมทางเลือกเพิ่มพ.ร.บ. และบริการต่อภาษี
          </p>
        </div>
      </section>

      <section className="section-padding py-0">
        <div className="section-container">
          <SectionHeading
            eyebrow="Catalog"
            title="เลือกดูตามประเภทความคุ้มครอง"
            description="ทุกหน้าแผนประกันเชื่อม CTA ไปยังฟอร์มขอใบเสนอราคากลางและพร้อมให้ทีมหลังบ้านติดตามสถานะ"
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {carProducts.map((product: any) => (
              <ProductCard
                key={product.slug}
                product={{
                  ...product,
                  href: buildProductHref(product.slug, product.category?.slug),
                }}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
