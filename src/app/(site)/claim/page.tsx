import Link from "next/link";
import { PageHero } from "@/components/shared/page-hero";

export default function ClaimPage() {
  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Claims"
        title="แจ้งเคลมและขอความช่วยเหลือ"
        description="รวบรวม workflow การเคลมเบื้องต้น พร้อมปุ่มลัดสำหรับแจ้งเคลมรถ กรอกข้อมูลเหตุการณ์ และส่งภาพประกอบให้ทีมติดตามได้เร็วขึ้น"
        primaryAction={{ label: "แจ้งเคลมรถ", href: "/claim/car" }}
        secondaryAction={{ label: "ติดต่อเจ้าหน้าที่", href: "/contact" }}
      />
      <section className="section-padding py-0">
        <div className="section-container grid gap-6 md:grid-cols-3">
          <div className="card-base">
            <h2 className="text-xl font-semibold text-foreground">1. เก็บข้อมูลสำคัญ</h2>
            <p className="mt-4 text-sm leading-7 text-muted">เลขกรมธรรม์ ทะเบียนรถ สถานที่เกิดเหตุ วันเวลา และภาพความเสียหายจะช่วยให้เปิดเคสได้เร็วขึ้น</p>
          </div>
          <div className="card-base">
            <h2 className="text-xl font-semibold text-foreground">2. ส่งคำขอในระบบ</h2>
            <p className="mt-4 text-sm leading-7 text-muted">แบบฟอร์มจะสร้างเลขอ้างอิงเคลมและบันทึกข้อมูลลงฐานข้อมูลเพื่อให้ admin ติดตามต่อได้</p>
          </div>
          <div className="card-base">
            <h2 className="text-xl font-semibold text-foreground">3. รอการติดต่อกลับ</h2>
            <p className="mt-4 text-sm leading-7 text-muted">ทีมงานจะเปลี่ยนสถานะคำขอจากใหม่ เป็นกำลังตรวจสอบ หรือดำเนินการแล้วผ่าน dashboard</p>
          </div>
        </div>
        <div className="mt-8">
          <Link href="/claim/car" className="inline-flex h-12 items-center justify-center rounded-2xl bg-danger px-6 text-sm font-semibold text-white">
            ไปยังแบบฟอร์มแจ้งเคลมรถ
          </Link>
        </div>
      </section>
    </div>
  );
}
