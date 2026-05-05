import type { Testimonial } from "@prisma/client";

type TestimonialCardProps = {
  testimonial: Pick<Testimonial, "name" | "province" | "message" | "rating">;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="card-base h-full">
      <div className="text-accent">
        {"★".repeat(testimonial.rating)}
        {"☆".repeat(Math.max(0, 5 - testimonial.rating))}
      </div>
      <p className="mt-4 text-sm leading-7 text-muted">“{testimonial.message}”</p>
      <div className="mt-6">
        <p className="font-semibold text-foreground">{testimonial.name}</p>
        <p className="text-sm text-muted">{testimonial.province}</p>
      </div>
    </article>
  );
}
