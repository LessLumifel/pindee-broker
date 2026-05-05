import { EmptyState } from "@/components/shared/empty-state";
import { PageHero } from "@/components/shared/page-hero";
import { getGarages, normalizeSearchTerm } from "@/lib/queries";

export default async function GaragesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const search = normalizeSearchTerm(params.q);
  const garages = await getGarages(search);

  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Network"
        title="อู่ในเครือตัวอย่าง"
        description="ค้นหาอู่ตามจังหวัดหรืออำเภอจากข้อมูล seed เพื่อแสดงตัวอย่าง directory module ที่ขยายได้ต่อ"
      />
      <section className="section-padding py-0">
        <div className="section-container">
          <form className="card-base mb-6">
            <label className="label-base">ค้นหาอู่</label>
            <input name="q" defaultValue={search} className="input-base" placeholder="เช่น กรุงเทพฯ, บางนา, เชียงใหม่" />
          </form>
          {garages.length ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {garages.map((garage: any) => (
                <div key={garage.name} className="card-base">
                  <h2 className="text-xl font-semibold text-foreground">{garage.name}</h2>
                  <p className="mt-3 text-sm text-muted">{garage.province} / {garage.district}</p>
                  <p className="mt-2 text-sm leading-7 text-muted">{garage.address}</p>
                  <p className="mt-2 text-sm font-medium text-foreground">{garage.phone}</p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState title="ไม่พบข้อมูลอู่" description="ลองเปลี่ยนคำค้นหาหรือเพิ่มข้อมูลจากฐานข้อมูลในภายหลัง" />
          )}
        </div>
      </section>
    </div>
  );
}
