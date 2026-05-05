import { updatePaymentStatusAction } from "@/app/actions/admin";
import { SubmitButton } from "@/components/ui/submit-button";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { prisma } from "@/lib/prisma";
import { createPrivateFileUrl } from "@/lib/upload";
import { formatCurrency, formatThaiDateTime } from "@/lib/utils";

export default async function AdminPaymentsPage() {
  const payments = await prisma.paymentNotification.findMany({
    orderBy: { createdAt: "desc" },
  });

  if (!payments.length) {
    return <EmptyState title="ยังไม่มีการแจ้งชำระเงิน" description="แบบฟอร์ม /payment/notify จะบันทึกข้อมูลเข้าหน้านี้" />;
  }

  return (
    <div className="space-y-5">
      {payments.map((payment) => (
        <div key={payment.id} className="card-base">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-muted">{payment.referenceNo}</p>
              <h2 className="mt-1 text-2xl font-semibold text-foreground">{payment.payerName}</h2>
              <p className="mt-2 text-sm text-muted">อ้างอิงใบเสนอราคา: {payment.quoteReference}</p>
            </div>
            <StatusBadge value={payment.status} />
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_320px]">
            <div className="rounded-2xl bg-surface-muted p-4 text-sm text-muted">
              <p>ยอดโอน: {formatCurrency(payment.transferredAmount)}</p>
              <p>ธนาคารต้นทาง: {payment.bankName}</p>
              <p>เวลาโอน: {formatThaiDateTime(payment.transferredAt)}</p>
              <p>สร้างเมื่อ: {formatThaiDateTime(payment.createdAt)}</p>
              {payment.note ? <p>หมายเหตุ: {payment.note}</p> : null}
              <a href={createPrivateFileUrl(payment.slipImageUrl)} target="_blank" className="mt-3 inline-block font-semibold text-primary">
                เปิดสลิปแนบ
              </a>
            </div>
            <form action={updatePaymentStatusAction} className="space-y-3">
              <input type="hidden" name="id" value={payment.id} />
              <div>
                <label className="label-base">สถานะการตรวจสอบ</label>
                <select name="status" defaultValue={payment.status} className="input-base">
                  <option value="pending">pending</option>
                  <option value="verified">verified</option>
                  <option value="rejected">rejected</option>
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
