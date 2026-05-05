import { PageHero } from "@/components/shared/page-hero";
import { LICENSE_ITEMS } from "@/lib/site-content";

export default function LicensesPage() {
  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Licenses"
        title="ใบอนุญาตและเอกสารกำกับ"
        description="หน้า placeholder สำหรับจัดวางเลขใบอนุญาต หนังสือรับรองบริษัท และเอกสารกำกับธุรกิจเมื่อนำไปใช้จริง"
      />
      <section className="section-padding py-0">
        <div className="section-container space-y-4">
          {LICENSE_ITEMS.map((item) => (
            <div key={item} className="card-base">
              <p className="text-sm leading-7 text-muted">{item}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
