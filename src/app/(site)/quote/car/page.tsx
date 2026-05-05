import { QuoteForm } from "@/components/forms/quote-form";
import { PageHero } from "@/components/shared/page-hero";

export default function QuoteCarPage() {
  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Quote Flow"
        title="ขอใบเสนอราคาประกันรถยนต์"
        description="แบบฟอร์มหลายขั้นตอนสำหรับเก็บข้อมูลรถ ความต้องการความคุ้มครอง และช่องทางติดต่อ เพื่อส่งต่อให้ทีมโบรกเกอร์เสนอแผนที่เหมาะสม"
      />
      <section className="section-padding py-0">
        <div className="section-container">
          <QuoteForm />
        </div>
      </section>
    </div>
  );
}
