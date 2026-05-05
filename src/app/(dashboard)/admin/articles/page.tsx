import { deleteArticleAction, saveArticleAction } from "@/app/actions/admin";
import { SubmitButton } from "@/components/ui/submit-button";
import { StatusBadge } from "@/components/shared/status-badge";
import { prisma } from "@/lib/prisma";
import { formatThaiDateTime } from "@/lib/utils";

export default async function AdminArticlesPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const params = await searchParams;
  const articles = await prisma.article.findMany({
    orderBy: { updatedAt: "desc" },
  });
  const editing = params.edit ? articles.find((article) => article.id === params.edit) : null;

  return (
    <div className="space-y-6">
      <form action={saveArticleAction} className="card-base space-y-4">
        <input type="hidden" name="id" value={editing?.id || ""} />
        <div>
          <h2 className="text-2xl font-semibold text-foreground">
            {editing ? "แก้ไขบทความ" : "สร้างบทความใหม่"}
          </h2>
          <p className="mt-2 text-sm text-muted">MVP นี้ใช้ plain textarea สำหรับ content เพื่อให้เริ่มใช้งานได้เร็วและปลอดภัยกว่าการรับ HTML ดิบ</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div><label className="label-base">ชื่อบทความ</label><input name="title" defaultValue={editing?.title || ""} className="input-base" /></div>
          <div><label className="label-base">Slug</label><input name="slug" defaultValue={editing?.slug || ""} className="input-base" /></div>
          <div className="md:col-span-2"><label className="label-base">Excerpt</label><textarea name="excerpt" defaultValue={editing?.excerpt || ""} className="input-base min-h-24" /></div>
          <div><label className="label-base">หมวดหมู่</label><input name="category" defaultValue={editing?.category || ""} className="input-base" /></div>
          <div><label className="label-base">สถานะ</label><select name="status" defaultValue={editing?.status || "draft"} className="input-base"><option value="draft">draft</option><option value="published">published</option><option value="archived">archived</option></select></div>
          <div><label className="label-base">วันที่เผยแพร่</label><input type="datetime-local" name="publishedAt" defaultValue={editing?.publishedAt ? new Date(editing.publishedAt).toISOString().slice(0, 16) : ""} className="input-base" /></div>
          <div><label className="label-base">Cover Image URL</label><input name="coverImageUrl" defaultValue={editing?.coverImageUrl || ""} className="input-base" /></div>
          <div><label className="label-base">SEO Title</label><input name="seoTitle" defaultValue={editing?.seoTitle || ""} className="input-base" /></div>
          <div className="md:col-span-2"><label className="label-base">SEO Description</label><textarea name="seoDescription" defaultValue={editing?.seoDescription || ""} className="input-base min-h-24" /></div>
          <div className="md:col-span-2"><label className="label-base">Content</label><textarea name="content" defaultValue={editing?.content || ""} className="input-base min-h-64" /></div>
        </div>
        <SubmitButton label={editing ? "อัปเดตบทความ" : "สร้างบทความ"} />
      </form>

      <div className="card-base overflow-x-auto">
        <table className="data-table min-w-full">
          <thead>
            <tr>
              <th>บทความ</th>
              <th>หมวดหมู่</th>
              <th>สถานะ</th>
              <th>แก้ไขล่าสุด</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((article) => (
              <tr key={article.id}>
                <td>{article.title}</td>
                <td>{article.category}</td>
                <td><StatusBadge value={article.status} /></td>
                <td>{formatThaiDateTime(article.updatedAt)}</td>
                <td className="flex flex-wrap gap-2">
                  <a href={`/admin/articles?edit=${article.id}`} className="inline-flex rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-strong">แก้ไข</a>
                  <form action={deleteArticleAction}>
                    <input type="hidden" name="id" value={article.id} />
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
