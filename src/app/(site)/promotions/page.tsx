import { PageHero } from "@/components/shared/page-hero";

const promotions = [
  "ส่วนลดค่าออกกรมธรรม์สำหรับลูกค้าที่อัปเดตข้อมูลครบถ้วนในครั้งแรก",
  "แพ็กเกจคู่พ.ร.บ. และบริการต่อภาษีรถเพื่อลดขั้นตอนการประสานงาน",
  "แคมเปญ onboarding สมาชิกนายหน้า พร้อมสื่อการขายและคู่มือใช้งานระบบ",
];

export default function PromotionsPage() {
  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Promotions"
        title="โปรโมชันและข้อเสนอพิเศษ"
        description="ใช้เป็นพื้นที่จัดการ campaign แบบ placeholder เพื่อให้ผู้ดูแลปรับเนื้อหาและแผนส่งเสริมการขายได้จากหลังบ้านในเฟสถัดไป"
      />
      <section className="section-padding py-0">
        <div className="section-container grid gap-5 lg:grid-cols-3">
          {promotions.map((item) => (
            <div key={item} className="card-base">
              <p className="text-sm leading-7 text-muted">{item}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
