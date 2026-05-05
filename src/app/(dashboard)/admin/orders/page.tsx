import { updateQuoteStatusAction } from "@/app/actions/admin";
import { SubmitButton } from "@/components/ui/submit-button";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { prisma } from "@/lib/prisma";
import { formatThaiDateTime } from "@/lib/utils";

export default async function AdminOrdersPage() {
  const orders = await prisma.quoteRequest.findMany({
    where: {
      status: {
        in: ["waiting_payment", "paid", "policy_issued", "cancelled"],
      },
    },
    include: { vehicle: true },
    orderBy: { updatedAt: "desc" },
  });

  if (!orders.length) {
    return <EmptyState title="ยังไม่มีงานขาย/ออกกรมธรรม์" description="รายการจะเริ่มแสดงเมื่อใบเสนอราคาถูกอัปเดตเป็นรอชำระเงินหรือขั้นถัดไป" />;
  }

  return (
    <div className="card-base overflow-x-auto">
      <table className="data-table min-w-full">
        <thead>
          <tr>
            <th>อ้างอิง</th>
            <th>ลูกค้า</th>
            <th>รถ</th>
            <th>สถานะ</th>
            <th>อัปเดตล่าสุด</th>
            <th>จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.referenceNo}</td>
              <td>{order.customerName}</td>
              <td>{order.vehicle?.carBrand} {order.vehicle?.carModel}</td>
              <td><StatusBadge value={order.status} /></td>
              <td>{formatThaiDateTime(order.updatedAt)}</td>
              <td>
                <form action={updateQuoteStatusAction} className="flex flex-wrap items-center gap-2">
                  <input type="hidden" name="id" value={order.id} />
                  <select name="status" defaultValue={order.status} className="input-base h-10 min-w-44 py-2">
                    <option value="waiting_payment">waiting_payment</option>
                    <option value="paid">paid</option>
                    <option value="policy_issued">policy_issued</option>
                    <option value="cancelled">cancelled</option>
                  </select>
                  <SubmitButton label="อัปเดต" pendingLabel="กำลังบันทึก..." />
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
