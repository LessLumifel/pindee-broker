import { CarClaimForm } from "@/components/forms/car-claim-form";
import { PageHero } from "@/components/shared/page-hero";

export default function CarClaimPage() {
  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Motor Claim"
        title="แบบฟอร์มแจ้งเคลมรถ"
        description="กรอกข้อมูลเหตุการณ์ แนบภาพ และส่งคำร้องเข้าสู่ระบบเพื่อให้ทีมงานเปิดเคส ตรวจสอบ และอัปเดตสถานะต่อในฝั่ง admin"
      />
      <section className="section-padding py-0">
        <div className="section-container">
          <CarClaimForm />
        </div>
      </section>
    </div>
  );
}
