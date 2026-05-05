import { updateClaimStatusAction } from "@/app/actions/admin";
import { SubmitButton } from "@/components/ui/submit-button";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { prisma } from "@/lib/prisma";
import { createPrivateFileUrl } from "@/lib/upload";
import { formatThaiDateTime } from "@/lib/utils";

export default async function AdminClaimsPage() {
  const claims = await prisma.claimRequest.findMany({
    include: { attachments: true },
    orderBy: { createdAt: "desc" },
  });

  if (!claims.length) {
    return <EmptyState title="ยังไม่มีการแจ้งเคลม" description="เมื่อมีการส่งฟอร์มแจ้งเคลมจากหน้า public รายการจะมาที่หน้านี้" />;
  }

  return (
    <div className="space-y-5">
      {claims.map((claim) => (
        <div key={claim.id} className="card-base">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-muted">{claim.referenceNo}</p>
              <h2 className="mt-1 text-2xl font-semibold text-foreground">{claim.fullName}</h2>
              <p className="mt-2 text-sm text-muted">{claim.policyNo} • {claim.licensePlate}</p>
            </div>
            <StatusBadge value={claim.status} />
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_320px]">
            <div className="rounded-2xl bg-surface-muted p-4 text-sm text-muted">
              <p>เกิดเหตุเมื่อ: {formatThaiDateTime(claim.accidentDateTime)}</p>
              <p>สถานที่: {claim.accidentLocation}</p>
              <p>คู่กรณี: {claim.hasCounterparty ? "มี" : "ไม่มี"}</p>
              <p>ผู้บาดเจ็บ: {claim.hasInjury ? "มี" : "ไม่มี"}</p>
              <p className="mt-2">{claim.description}</p>
              {claim.attachments.length ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {claim.attachments.map((attachment) => (
                    <a key={attachment.id} href={createPrivateFileUrl(attachment.fileUrl)} target="_blank" className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary">
                      ไฟล์แนบ
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
            <form action={updateClaimStatusAction} className="space-y-3">
              <input type="hidden" name="id" value={claim.id} />
              <div>
                <label className="label-base">สถานะ</label>
                <select name="status" defaultValue={claim.status} className="input-base">
                  <option value="new">new</option>
                  <option value="reviewing">reviewing</option>
                  <option value="contacted">contacted</option>
                  <option value="in_progress">in_progress</option>
                  <option value="completed">completed</option>
                  <option value="rejected">rejected</option>
                </select>
              </div>
              <SubmitButton label="อัปเดตสถานะ" />
            </form>
          </div>
        </div>
      ))}
    </div>
  );
}
