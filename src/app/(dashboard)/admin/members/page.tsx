import { updateMemberStatusAction } from "@/app/actions/admin";
import { SubmitButton } from "@/components/ui/submit-button";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { prisma } from "@/lib/prisma";
import { createPrivateFileUrl } from "@/lib/upload";
import { formatThaiDate } from "@/lib/utils";

export default async function AdminMembersPage() {
  const members = await prisma.memberProfile.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });

  if (!members.length) {
    return <EmptyState title="ยังไม่มีสมาชิกสมัครใหม่" description="เมื่อมีการส่งแบบฟอร์ม /member/register รายการจะมาแสดงที่หน้านี้" />;
  }

  return (
    <div className="space-y-5">
      {members.map((member) => (
        <div key={member.id} className="card-base">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-muted">{member.memberCode || "ยังไม่สร้างรหัสสมาชิก"}</p>
              <h2 className="mt-1 text-2xl font-semibold text-foreground">{member.user.name}</h2>
              <p className="mt-2 text-sm text-muted">{member.user.email} • {member.user.phone}</p>
            </div>
            <StatusBadge value={member.status} />
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_340px]">
            <div className="rounded-2xl bg-surface-muted p-4 text-sm text-muted">
              <p>จังหวัด: {member.province}</p>
              <p>อาชีพ: {member.occupation || "-"}</p>
              <p>วันเกิด: {formatThaiDate(member.birthDate)}</p>
              <p>บัญชี: {member.bankName} / {member.bankAccountNo}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {member.idCardFilePath ? <a href={createPrivateFileUrl(member.idCardFilePath)} target="_blank" className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary">บัตรประชาชน</a> : null}
                {member.brokerLicenseFilePath ? <a href={createPrivateFileUrl(member.brokerLicenseFilePath)} target="_blank" className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary">ใบอนุญาต</a> : null}
                {member.bankBookFilePath ? <a href={createPrivateFileUrl(member.bankBookFilePath)} target="_blank" className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary">สมุดบัญชี</a> : null}
              </div>
            </div>
            <form action={updateMemberStatusAction} className="space-y-3">
              <input type="hidden" name="id" value={member.id} />
              <div>
                <label className="label-base">สถานะสมาชิก</label>
                <select name="status" defaultValue={member.status} className="input-base">
                  <option value="pending">pending</option>
                  <option value="approved">approved</option>
                  <option value="rejected">rejected</option>
                  <option value="suspended">suspended</option>
                </select>
              </div>
              <div>
                <label className="label-base">เหตุผลกรณีปฏิเสธ/พักใช้</label>
                <textarea name="rejectedReason" defaultValue={member.rejectedReason || ""} className="input-base min-h-24" />
              </div>
              <SubmitButton label="บันทึกสถานะ" />
            </form>
          </div>
        </div>
      ))}
    </div>
  );
}
