import { PageHero } from "@/components/shared/page-hero";

export default function AboutPage() {
  return (
    <div className="pb-16">
      <PageHero
        eyebrow="About"
        title="เกี่ยวกับ Lumifel Broker"
        description="แบรนด์สมมติสำหรับ MVP นี้ ออกแบบมาเพื่อแสดงโครงสร้างธุรกิจโบรกเกอร์ประกันภัยออนไลน์ที่ใช้งานได้จริงและต่อยอดสู่ระบบ production ได้"
      />
      <section className="section-padding py-0">
        <div className="section-container grid gap-6 lg:grid-cols-3">
          <div className="card-base">
            <h2 className="text-xl font-semibold text-foreground">วิสัยทัศน์</h2>
            <p className="mt-4 text-sm leading-7 text-muted">ทำให้การซื้อประกัน การติดตามสถานะ และการทำงานของนายหน้ามีระบบมากขึ้น โปร่งใสขึ้น และตอบลูกค้าได้เร็วขึ้น</p>
          </div>
          <div className="card-base">
            <h2 className="text-xl font-semibold text-foreground">แนวทางให้บริการ</h2>
            <p className="mt-4 text-sm leading-7 text-muted">เน้นการเปรียบเทียบทางเลือกที่เหมาะกับงบประมาณและลักษณะการใช้งานจริง พร้อมเก็บข้อมูลใน workflow เดียวกัน</p>
          </div>
          <div className="card-base">
            <h2 className="text-xl font-semibold text-foreground">จุดแข็งของระบบ</h2>
            <p className="mt-4 text-sm leading-7 text-muted">รวม public site, auth, dashboards, upload, validation และ persistence ในโครงสร้างที่ดูแลต่อได้ง่าย</p>
          </div>
        </div>
      </section>
    </div>
  );
}
