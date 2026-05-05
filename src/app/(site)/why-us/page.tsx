import { PageHero } from "@/components/shared/page-hero";
import { WHY_US_POINTS } from "@/lib/site-content";

export default function WhyUsPage() {
  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Why Us"
        title="ทำไมหลายทีมถึงเลือก workflow แบบนี้"
        description="ยึดจาก pain point ของเว็บโบรกเกอร์แบบเดิม แล้วปรับให้เป็นโครงสร้างที่สะอาด ปลอดภัยขึ้น และขยายง่ายขึ้น"
      />
      <section className="section-padding py-0">
        <div className="section-container grid gap-6 lg:grid-cols-3">
          {WHY_US_POINTS.map((item) => (
            <div key={item.title} className="card-base">
              <h2 className="text-xl font-semibold text-foreground">{item.title}</h2>
              <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
