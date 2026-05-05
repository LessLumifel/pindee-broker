import { EmptyState } from "@/components/shared/empty-state";
import { PageHero } from "@/components/shared/page-hero";
import { getHospitals, normalizeSearchTerm } from "@/lib/queries";

export default async function HospitalsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const search = normalizeSearchTerm(params.q);
  const hospitals = await getHospitals(search);

  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Medical Network"
        title="โรงพยาบาลตัวอย่าง"
        description="ใช้สำหรับประกอบการอธิบายแผนประกันสุขภาพและขยายเป็น network จริงได้ใน production"
      />
      <section className="section-padding py-0">
        <div className="section-container">
          <form className="card-base mb-6">
            <label className="label-base">ค้นหาโรงพยาบาล</label>
            <input name="q" defaultValue={search} className="input-base" placeholder="เช่น กรุงเทพฯ, ชลบุรี, ภูเก็ต" />
          </form>
          {hospitals.length ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {hospitals.map((hospital: any) => (
                <div key={hospital.name} className="card-base">
                  <h2 className="text-xl font-semibold text-foreground">{hospital.name}</h2>
                  <p className="mt-3 text-sm text-muted">{hospital.province} / {hospital.district}</p>
                  <p className="mt-2 text-sm leading-7 text-muted">{hospital.address}</p>
                  <p className="mt-2 text-sm font-medium text-foreground">{hospital.phone}</p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState title="ไม่พบข้อมูลโรงพยาบาล" description="ลองเปลี่ยนคำค้นหาหรือเพิ่มข้อมูลจากฐานข้อมูลในภายหลัง" />
          )}
        </div>
      </section>
    </div>
  );
}
