import { getAdminDashboardStats } from "@/lib/queries";
import { formatThaiDateTime } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const stats = await getAdminDashboardStats();

  return (
    <div className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "คำขอใบเสนอราคาทั้งหมด", value: stats.totalQuoteRequests },
          { label: "แจ้งชำระรอตรวจสอบ", value: stats.pendingPayments },
          { label: "เคลมใหม่", value: stats.pendingClaims },
          { label: "สมาชิกค้างอนุมัติ", value: stats.pendingMembers },
        ].map((item) => (
          <div key={item.label} className="card-base">
            <p className="text-sm text-muted">{item.label}</p>
            <p className="headline mt-3 text-4xl font-semibold text-foreground">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="card-base">
        <h2 className="text-xl font-semibold text-foreground">ข้อความติดต่อล่าสุด</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="data-table min-w-full">
            <thead>
              <tr>
                <th>หัวข้อ</th>
                <th>ผู้ติดต่อ</th>
                <th>โทร</th>
                <th>สถานะ</th>
                <th>เวลา</th>
              </tr>
            </thead>
            <tbody>
              {stats.latestContacts.map((contact) => (
                <tr key={contact.id}>
                  <td>{contact.topic}</td>
                  <td>{contact.fullName}</td>
                  <td>{contact.phone}</td>
                  <td>{contact.status}</td>
                  <td>{formatThaiDateTime(contact.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
