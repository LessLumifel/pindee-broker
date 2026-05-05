import Link from "next/link";
import { ArrowRight, CarFront, FileText, HeartPulse, Home, Plane, ShieldPlus, Stethoscope, UserPlus } from "lucide-react";
import { ArticleCard } from "@/components/shared/article-card";
import { ProductCard } from "@/components/shared/product-card";
import { QuickQuoteForm } from "@/components/forms/quick-quote-form";
import { SectionHeading } from "@/components/shared/section-heading";
import { TestimonialCard } from "@/components/shared/testimonial-card";
import { getFeaturedProducts, getLatestArticles, getPartnerCompanies, getTestimonials } from "@/lib/queries";
import { HOME_PROCESS_STEPS, WHY_US_POINTS } from "@/lib/site-content";
import { buildProductHref } from "@/lib/product-routes";

const categoryCards = [
  { title: "ประกันภัยรถยนต์", href: "/car-insurance", icon: CarFront },
  { title: "พ.ร.บ.", href: "/compulsory-insurance", icon: FileText },
  { title: "ประกันสุขภาพ", href: "/health-insurance", icon: Stethoscope },
  { title: "ประกันอุบัติเหตุ", href: "/accident-insurance", icon: ShieldPlus },
  { title: "ประกันอัคคีภัย/บ้าน", href: "/home-insurance", icon: Home },
  { title: "ประกันเดินทาง", href: "/travel-insurance", icon: Plane },
  { title: "ประกันชีวิต", href: "/life-insurance", icon: HeartPulse },
];

export default async function HomePage() {
  const [featuredProducts, latestArticles, testimonials, partners] = await Promise.all([
    getFeaturedProducts(),
    getLatestArticles(3),
    getTestimonials(),
    getPartnerCompanies(),
  ]);

  return (
    <>
      <section className="section-padding pt-10">
        <div className="section-container grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="glass-card rounded-[2rem] border border-white/60 px-6 py-10 sm:px-8 lg:px-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Lumifel Broker
            </p>
            <h1 className="headline mt-4 text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              เปรียบเทียบและขอใบเสนอราคาประกันออนไลน์สำหรับลูกค้าและนายหน้า
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
              ระบบเดียวสำหรับขอราคา แจ้งชำระเงิน แจ้งเคลม สมัครสมาชิกนายหน้า และติดตามงานหลังบ้านแบบพร้อมใช้งาน
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote/car" className="inline-flex h-12 items-center justify-center rounded-2xl bg-primary px-6 text-sm font-semibold text-white hover:bg-primary-strong">
                เช็คเบี้ยประกันรถยนต์
              </Link>
              <Link href="/member/register" className="inline-flex h-12 items-center justify-center rounded-2xl border border-border bg-white px-6 text-sm font-semibold text-foreground hover:border-primary hover:text-primary">
                สมัครสมาชิกนายหน้า
              </Link>
              <Link href="/claim/car" className="inline-flex h-12 items-center justify-center rounded-2xl bg-danger px-6 text-sm font-semibold text-white hover:bg-danger/90">
                แจ้งเคลม/เหตุฉุกเฉิน
              </Link>
            </div>
          </div>
          <div className="space-y-4 rounded-[2rem] bg-secondary px-6 py-8 text-white shadow-[0_24px_80px_-40px_rgba(18,54,74,0.8)]">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
              Quick Quote
            </p>
            <h2 className="headline text-3xl font-semibold">เริ่มต้นขอราคาได้ทันที</h2>
            <p className="text-sm leading-7 text-white/75">
              กรอกข้อมูลเบื้องต้นเพื่อส่งต่อไปยังฟอร์มหลายขั้นตอนที่เก็บข้อมูลครบสำหรับทีมโบรกเกอร์
            </p>
            <QuickQuoteForm />
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="section-container">
          <SectionHeading
            eyebrow="Products"
            title="หมวดประกันหลัก"
            description="เริ่มต้นจากหมวดที่ต้องการ แล้วค่อยลงรายละเอียดเฉพาะประเภทประกันหรือบริการที่เกี่ยวข้อง"
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {categoryCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link key={card.href} href={card.href} className="card-base flex items-center gap-4 hover:border-primary">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{card.title}</p>
                    <p className="mt-1 text-sm text-muted">ดูรายละเอียด</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="section-container">
          <SectionHeading
            eyebrow="Featured"
            title="แผนยอดนิยม"
            description="ใช้ข้อมูลตั้งต้นจากฐานข้อมูลสินค้าและสามารถแก้ไขภายหลังได้จากระบบหลังบ้าน"
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredProducts.map((product: any) => (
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

      <section className="section-padding pt-0">
        <div className="section-container">
          <SectionHeading
            eyebrow="Partners"
            title="ตัวอย่างพาร์ตเนอร์ในระบบ"
            description="ใช้ placeholder card แทนโลโก้จริง เพื่อให้ทีมสามารถเปลี่ยนเป็นแบรนด์ที่ได้รับอนุญาตภายหลัง"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {partners.map((company: any) => (
              <div key={company.name} className="rounded-3xl border border-dashed border-border bg-white px-5 py-8 text-center">
                <p className="font-semibold text-foreground">{company.name}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted">Partner Placeholder</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="section-container grid gap-6 lg:grid-cols-3">
          {WHY_US_POINTS.map((item) => (
            <div key={item.title} className="card-base">
              <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="section-container">
          <SectionHeading
            eyebrow="Process"
            title="ขั้นตอนใช้งานหลัก"
            description="ออกแบบ flow ตามงานจริงของนายหน้าประกัน ตั้งแต่รับข้อมูลจนถึงออกกรมธรรม์"
          />
          <div className="mt-8 grid gap-5 lg:grid-cols-4">
            {HOME_PROCESS_STEPS.map((item) => (
              <div key={item.step} className="card-base">
                <p className="text-sm font-semibold text-primary">{item.step}</p>
                <h3 className="mt-3 text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="section-container">
          <SectionHeading
            eyebrow="Articles"
            title="บทความล่าสุด"
            description="ระบบบทความเชื่อมกับฐานข้อมูลและจัดการผ่าน admin ได้"
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {latestArticles.map((article: any) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
          <div className="mt-8">
            <Link href="/articles" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              ดูบทความทั้งหมด
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="section-container">
          <SectionHeading
            eyebrow="Testimonials"
            title="เสียงตอบรับจากผู้ใช้งาน"
            description="ตัวอย่างรีวิวจากฐานข้อมูล testimonial ที่สามารถเปลี่ยนสถานะเผยแพร่ได้"
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial: any) => (
              <TestimonialCard key={`${testimonial.name}-${testimonial.province}`} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="section-container rounded-[2rem] bg-secondary px-6 py-10 text-white sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="headline text-3xl font-semibold">พร้อมเริ่มต้นใช้งานแล้วหรือยัง</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/75">
                ใช้งานได้ทั้งฝั่งลูกค้าและฝั่งนายหน้า พร้อม dashboard จัดการงานสำคัญสำหรับธุรกิจประกัน
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/quote/car" className="inline-flex h-12 items-center justify-center rounded-2xl bg-white px-6 text-sm font-semibold text-secondary">
                เริ่มขอใบเสนอราคา
              </Link>
              <Link href="/member/register" className="inline-flex h-12 items-center justify-center rounded-2xl border border-white/20 px-6 text-sm font-semibold text-white">
                <UserPlus className="mr-2 h-4 w-4" />
                สมัครสมาชิกนายหน้า
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
