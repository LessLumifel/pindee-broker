import { PageHero } from "@/components/shared/page-hero";
import { TestimonialCard } from "@/components/shared/testimonial-card";
import { getTestimonials } from "@/lib/queries";

export default async function ReviewsPage() {
  const testimonials = await getTestimonials();

  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Reviews"
        title="รีวิวจากลูกค้า"
        description="ดึงข้อมูลจาก testimonial module เพื่อใช้ทั้งบนหน้าแรกและหน้ารีวิวเฉพาะ"
      />
      <section className="section-padding py-0">
        <div className="section-container grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial: any) => (
            <TestimonialCard key={`${testimonial.name}-${testimonial.province}`} testimonial={testimonial} />
          ))}
        </div>
      </section>
    </div>
  );
}
