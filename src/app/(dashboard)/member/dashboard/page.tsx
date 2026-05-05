import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { getMemberDashboard } from "@/lib/queries";
import { requireMemberUser } from "@/lib/server-auth";
import { formatThaiDateTime } from "@/lib/utils";

export default async function MemberDashboardPage() {
  const session = await requireMemberUser();
  const { profile, quotes } = await getMemberDashboard(
    session.user.id,
    session.user.email
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-5 md:grid-cols-3">
        <div className="card-base">
          <p className="text-sm text-muted">สถานะสมาชิก</p>
          <p className="mt-3 text-2xl font-semibold text-foreground">{profile?.status || "ยังไม่มีโปรไฟล์"}</p>
        </div>
        <div className="card-base">
          <p className="text-sm text-muted">รหัสสมาชิก</p>
          <p className="mt-3 text-2xl font-semibold text-foreground">{profile?.memberCode || "รออนุมัติ"}</p>
        </div>
        <div className="card-base">
          <p className="text-sm text-muted">คำขอใบเสนอราคาของคุณ</p>
          <p className="mt-3 text-2xl font-semibold text-foreground">{quotes.length}</p>
        </div>
      </div>
      <div className="card-base">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-foreground">คำขอใบเสนอราคาล่าสุด</h2>
            <p className="mt-2 text-sm text-muted">เชื่อมจากข้อมูล quote ที่สร้างด้วยบัญชีสมาชิกหรืออีเมลเดียวกัน</p>
          </div>
          <Link href="/quote/car" className="inline-flex rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white">
            ขอใบเสนอราคาใหม่
          </Link>
        </div>
        <div className="mt-5">
          {quotes.length ? (
            <div className="overflow-x-auto">
              <table className="data-table min-w-full">
                <thead>
                  <tr>
                    <th>อ้างอิง</th>
                    <th>ประเภท</th>
                    <th>รถ</th>
                    <th>สถานะ</th>
                    <th>สร้างเมื่อ</th>
                  </tr>
                </thead>
                <tbody>
                  {quotes.map((quote) => (
                    <tr key={quote.id}>
                      <td>{quote.referenceNo}</td>
                      <td>{quote.insuranceType}</td>
                      <td>{quote.vehicle?.carBrand} {quote.vehicle?.carModel}</td>
                      <td>{quote.status}</td>
                      <td>{formatThaiDateTime(quote.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState title="ยังไม่มีคำขอใบเสนอราคา" description="เริ่มต้นจากหน้าเช็คเบี้ยประกันรถยนต์เพื่อให้รายการมาปรากฏที่นี่" />
          )}
        </div>
      </div>
    </div>
  );
}
