import { updateQuoteStatusAction } from "@/app/actions/admin";
import { SubmitButton } from "@/components/ui/submit-button";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { prisma } from "@/lib/prisma";
import { formatThaiDateTime } from "@/lib/utils";

export default async function AdminQuotesPage() {
  const quotes = await prisma.quoteRequest.findMany({
    include: { vehicle: true },
    orderBy: { createdAt: "desc" },
  });

  if (!quotes.length) {
    return <EmptyState title="ยังไม่มีคำขอใบเสนอราคา" description="เมื่อมีการส่งฟอร์มจากหน้า public รายการจะปรากฏที่หน้านี้" />;
  }

  return (
    <div className="space-y-5">
      {quotes.map((quote) => (
        <div key={quote.id} className="card-base">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-muted">{quote.referenceNo}</p>
              <h2 className="mt-1 text-2xl font-semibold text-foreground">{quote.customerName}</h2>
              <p className="mt-2 text-sm text-muted">
                {quote.vehicle?.carBrand} {quote.vehicle?.carModel} ปี {quote.vehicle?.carYear}
              </p>
              <p className="text-sm text-muted">{quote.phone} • {quote.email || "ไม่ระบุอีเมล"}</p>
            </div>
            <StatusBadge value={quote.status} />
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_320px]">
            <div className="rounded-2xl bg-surface-muted p-4 text-sm text-muted">
              <p>ประเภทประกัน: {quote.insuranceType}</p>
              <p>ซ่อม: {quote.repairType}</p>
              <p>กล้องหน้ารถ: {quote.hasDashcam ? "มี" : "ไม่มี"}</p>
              <p>น้ำท่วม: {quote.hasFloodCoverage ? "ต้องการดูแผน" : "ไม่ระบุ"}</p>
              <p>สร้างเมื่อ: {formatThaiDateTime(quote.createdAt)}</p>
            </div>
            <form action={updateQuoteStatusAction} className="space-y-3">
              <input type="hidden" name="id" value={quote.id} />
              <div>
                <label className="label-base">อัปเดตสถานะ</label>
                <select name="status" defaultValue={quote.status} className="input-base">
                  <option value="new">new</option>
                  <option value="contacted">contacted</option>
                  <option value="quoted">quoted</option>
                  <option value="waiting_payment">waiting_payment</option>
                  <option value="paid">paid</option>
                  <option value="policy_issued">policy_issued</option>
                  <option value="cancelled">cancelled</option>
                </select>
              </div>
              <div>
                <label className="label-base">บันทึกภายใน</label>
                <textarea name="note" defaultValue={quote.note || ""} className="input-base min-h-24" />
              </div>
              <SubmitButton label="บันทึกสถานะ" />
            </form>
          </div>
        </div>
      ))}
    </div>
  );
}
