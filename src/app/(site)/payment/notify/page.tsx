import { PaymentNotifyForm } from "@/components/forms/payment-notify-form";
import { PageHero } from "@/components/shared/page-hero";

export default function PaymentNotifyPage() {
  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Payment Notify"
        title="แจ้งชำระเงิน"
        description="ส่งข้อมูลการโอนและแนบสลิปเพื่อให้ทีมงานตรวจสอบสถานะ และผูกข้อมูลเข้ากับใบเสนอราคาที่เกี่ยวข้อง"
      />
      <section className="section-padding py-0">
        <div className="section-container">
          <PaymentNotifyForm />
        </div>
      </section>
    </div>
  );
}
