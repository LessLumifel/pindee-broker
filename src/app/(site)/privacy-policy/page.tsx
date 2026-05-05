import { PageHero } from "@/components/shared/page-hero";

const privacySections = [
  "ระบบนี้เก็บข้อมูลส่วนบุคคลเท่าที่จำเป็นต่อการขอใบเสนอราคา การสมัครสมาชิก การแจ้งชำระเงิน และการแจ้งเคลม",
  "ข้อมูลเอกสารแนบถูกจัดเก็บผ่าน local private upload adapter สำหรับการพัฒนา และควรย้ายไป cloud storage พร้อม signed access ใน production",
  "ผู้ดูแลระบบควรกำหนด retention policy, legal basis และสิทธิของเจ้าของข้อมูลให้สอดคล้องกับ PDPA ก่อนใช้งานจริง",
];

export default function PrivacyPolicyPage() {
  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Privacy"
        title="นโยบายความเป็นส่วนตัว"
        description="ข้อความ placeholder สำหรับอธิบายการเก็บ ใช้ เปิดเผย และเก็บรักษาข้อมูลส่วนบุคคลในระบบ"
      />
      <section className="section-padding py-0">
        <div className="section-container space-y-4">
          {privacySections.map((item) => (
            <div key={item} className="card-base">
              <p className="text-sm leading-7 text-muted">{item}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
