import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/shared/page-hero";
import { getSiteSettings } from "@/lib/queries";

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Contact"
        title="ติดต่อทีมงาน"
        description="ใช้ฟอร์มนี้สำหรับสอบถามซื้อประกัน ต่อประกัน แจ้งปัญหาเอกสาร หรือประสานเรื่องสมาชิกนายหน้า"
      />
      <section className="section-padding py-0">
        <div className="section-container grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="card-base space-y-4">
            <div>
              <p className="text-sm text-muted">บริษัท</p>
              <h2 className="text-2xl font-semibold text-foreground">{settings.companyName}</h2>
            </div>
            <div>
              <p className="text-sm text-muted">โทรศัพท์</p>
              <p className="text-base font-medium text-foreground">{settings.phone}</p>
            </div>
            <div>
              <p className="text-sm text-muted">อีเมล</p>
              <p className="text-base font-medium text-foreground">{settings.email}</p>
            </div>
            <div>
              <p className="text-sm text-muted">LINE</p>
              <p className="text-base font-medium text-foreground">{settings.lineId}</p>
            </div>
            <div>
              <p className="text-sm text-muted">ที่อยู่</p>
              <p className="text-base font-medium text-foreground">{settings.address}</p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
