import { MemberRegistrationForm } from "@/components/forms/member-registration-form";
import { PageHero } from "@/components/shared/page-hero";

export default function MemberRegisterPage() {
  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Broker Registration"
        title="สมัครสมาชิกนายหน้า"
        description="เก็บข้อมูลส่วนตัว ใบอนุญาต บัญชีรับผลประโยชน์ และเอกสารประกอบเพื่อให้ผู้ดูแลตรวจสอบและอนุมัติสมาชิกในระบบ"
      />
      <section className="section-padding py-0">
        <div className="section-container">
          <MemberRegistrationForm />
        </div>
      </section>
    </div>
  );
}
