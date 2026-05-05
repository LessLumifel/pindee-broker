import { EmptyState } from "@/components/shared/empty-state";
import { getMemberDashboard } from "@/lib/queries";
import { requireMemberUser } from "@/lib/server-auth";
import { formatThaiDateTime } from "@/lib/utils";

export default async function MemberQuotesPage() {
  const session = await requireMemberUser();
  const { quotes } = await getMemberDashboard(session.user.id, session.user.email);

  if (!quotes.length) {
    return <EmptyState title="ยังไม่มีรายการ quote" description="ระบบจะแสดงรายการ quote ที่ผูกกับสมาชิกหรือใช้อีเมลเดียวกันกับบัญชีนี้" />;
  }

  return (
    <div className="card-base overflow-x-auto">
      <table className="data-table min-w-full">
        <thead>
          <tr>
            <th>อ้างอิง</th>
            <th>ประเภทประกัน</th>
            <th>รถ</th>
            <th>สถานะ</th>
            <th>วันที่</th>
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
  );
}
