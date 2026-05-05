import { PageHero } from "@/components/shared/page-hero";

const cookieItems = [
  "ระบบอาจใช้คุกกี้พื้นฐานเพื่อรักษา session การเข้าสู่ระบบและความปลอดภัยของหน้า admin/member",
  "หากมีการติดตั้ง analytics หรือ marketing tools ในอนาคต ควรเพิ่ม consent banner และจัดการประเภทคุกกี้อย่างชัดเจน",
  "ผู้ดูแลควรเปิดเผยวัตถุประสงค์ ระยะเวลา และวิธีลบคุกกี้ให้สอดคล้องกับข้อกำหนดกฎหมายที่เกี่ยวข้อง",
];

export default function CookiePolicyPage() {
  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Cookies"
        title="นโยบายคุกกี้"
        description="ข้อความ placeholder สำหรับอธิบายคุกกี้ที่ใช้ในระบบและแนวทางจัดการ consent ใน production"
      />
      <section className="section-padding py-0">
        <div className="section-container space-y-4">
          {cookieItems.map((item) => (
            <div key={item} className="card-base">
              <p className="text-sm leading-7 text-muted">{item}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
