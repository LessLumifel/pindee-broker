import { deleteProductAction, saveProductAction } from "@/app/actions/admin";
import { SubmitButton } from "@/components/ui/submit-button";
import { StatusBadge } from "@/components/shared/status-badge";
import { prisma } from "@/lib/prisma";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const params = await searchParams;
  const [categories, companies, products] = await Promise.all([
    prisma.insuranceCategory.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.insuranceCompany.findMany({ orderBy: { name: "asc" } }),
    prisma.insuranceProduct.findMany({
      include: { category: true, company: true },
      orderBy: { updatedAt: "desc" },
    }),
  ]);

  const editing = params.edit
    ? products.find((product) => product.id === params.edit)
    : null;

  return (
    <div className="space-y-6">
      <form action={saveProductAction} className="card-base space-y-4">
        <input type="hidden" name="id" value={editing?.id || ""} />
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">
              {editing ? "แก้ไขสินค้า" : "เพิ่มสินค้าใหม่"}
            </h2>
            <p className="mt-2 text-sm text-muted">ใช้ฟอร์มเดียวสำหรับสร้างหรือแก้ไขข้อมูลสินค้าใน catalog</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="label-base">หมวดหมู่</label>
            <select name="categoryId" defaultValue={editing?.categoryId || ""} className="input-base">
              <option value="">เลือกหมวดหมู่</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-base">บริษัทประกัน</label>
            <select name="companyId" defaultValue={editing?.companyId || ""} className="input-base">
              <option value="">ไม่ระบุ</option>
              {companies.map((company) => (
                <option key={company.id} value={company.id}>{company.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-base">ชื่อสินค้า</label>
            <input name="title" defaultValue={editing?.title || ""} className="input-base" />
          </div>
          <div>
            <label className="label-base">Slug</label>
            <input name="slug" defaultValue={editing?.slug || ""} className="input-base" />
          </div>
          <div className="md:col-span-2">
            <label className="label-base">คำอธิบายสั้น</label>
            <textarea name="excerpt" defaultValue={editing?.excerpt || ""} className="input-base min-h-24" />
          </div>
          <div className="md:col-span-2">
            <label className="label-base">รายละเอียดสินค้า</label>
            <textarea name="description" defaultValue={editing?.description || ""} className="input-base min-h-28" />
          </div>
          <div>
            <label className="label-base">ความคุ้มครอง (ขึ้นบรรทัดใหม่)</label>
            <textarea name="coverageDetails" defaultValue={editing?.coverageDetails || ""} className="input-base min-h-28" />
          </div>
          <div>
            <label className="label-base">คุณสมบัติผู้สมัคร</label>
            <textarea name="eligibility" defaultValue={editing?.eligibility || ""} className="input-base min-h-28" />
          </div>
          <div>
            <label className="label-base">เอกสารที่ใช้</label>
            <textarea name="requiredDocuments" defaultValue={editing?.requiredDocuments || ""} className="input-base min-h-28" />
          </div>
          <div>
            <label className="label-base">ข้อยกเว้น</label>
            <textarea name="exclusions" defaultValue={editing?.exclusions || ""} className="input-base min-h-28" />
          </div>
          <div>
            <label className="label-base">ราคาเริ่มต้น</label>
            <input name="startingPrice" defaultValue={editing?.startingPrice || ""} className="input-base" />
          </div>
          <div>
            <label className="label-base">สถานะ</label>
            <select name="status" defaultValue={editing?.status || "published"} className="input-base">
              <option value="draft">draft</option>
              <option value="published">published</option>
              <option value="archived">archived</option>
            </select>
          </div>
          <label className="flex items-center gap-3 rounded-2xl border border-border bg-surface-muted px-4 py-3 text-sm">
            <input type="checkbox" name="isFeatured" defaultChecked={editing?.isFeatured || false} className="h-5 w-5" />
            แสดงเป็นสินค้าแนะนำ
          </label>
        </div>
        <SubmitButton label={editing ? "อัปเดตสินค้า" : "สร้างสินค้า"} />
      </form>

      <div className="card-base overflow-x-auto">
        <table className="data-table min-w-full">
          <thead>
            <tr>
              <th>สินค้า</th>
              <th>หมวดหมู่</th>
              <th>บริษัท</th>
              <th>สถานะ</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.title}</td>
                <td>{product.category.name}</td>
                <td>{product.company?.name || "-"}</td>
                <td><StatusBadge value={product.status} /></td>
                <td className="flex flex-wrap gap-2">
                  <a href={`/admin/products?edit=${product.id}`} className="inline-flex rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-strong">แก้ไข</a>
                  <form action={deleteProductAction}>
                    <input type="hidden" name="id" value={product.id} />
                    <button type="submit" className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-danger">ลบ</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
