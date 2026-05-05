import { updateContactStatusAction } from "@/app/actions/admin";
import { SubmitButton } from "@/components/ui/submit-button";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { prisma } from "@/lib/prisma";
import { formatThaiDateTime } from "@/lib/utils";

export default async function AdminContactsPage() {
  const contacts = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  if (!contacts.length) {
    return <EmptyState title="ยังไม่มีข้อความติดต่อ" description="รายการจากฟอร์มติดต่อจะปรากฏที่หน้านี้" />;
  }

  return (
    <div className="space-y-5">
      {contacts.map((contact) => (
        <div key={contact.id} className="card-base">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-muted">{contact.topic}</p>
              <h2 className="mt-1 text-2xl font-semibold text-foreground">{contact.fullName}</h2>
              <p className="mt-2 text-sm text-muted">{contact.phone} • {contact.email || "ไม่ระบุอีเมล"}</p>
            </div>
            <StatusBadge value={contact.status} />
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_280px]">
            <div className="rounded-2xl bg-surface-muted p-4 text-sm text-muted">
              <p>{contact.message}</p>
              <p className="mt-3">ส่งเมื่อ {formatThaiDateTime(contact.createdAt)}</p>
            </div>
            <form action={updateContactStatusAction} className="space-y-3">
              <input type="hidden" name="id" value={contact.id} />
              <div>
                <label className="label-base">สถานะ</label>
                <select name="status" defaultValue={contact.status} className="input-base">
                  <option value="new">new</option>
                  <option value="read">read</option>
                  <option value="replied">replied</option>
                  <option value="closed">closed</option>
                </select>
              </div>
              <SubmitButton label="บันทึกสถานะ" />
            </form>
          </div>
        </div>
      ))}
    </div>
  );
}
