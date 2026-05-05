import { EmptyState } from "@/components/shared/empty-state";
import { getMemberDashboard } from "@/lib/queries";
import { requireMemberUser } from "@/lib/server-auth";
import { formatThaiDate } from "@/lib/utils";

export default async function MemberProfilePage() {
  const session = await requireMemberUser();
  const { profile } = await getMemberDashboard(session.user.id, session.user.email);

  if (!profile) {
    return <EmptyState title="ไม่พบข้อมูลโปรไฟล์สมาชิก" description="บัญชีนี้อาจยังไม่ได้เชื่อมกับใบสมัครสมาชิกหรือยังรอการอนุมัติ" />;
  }

  return (
    <div className="card-base">
      <h2 className="text-2xl font-semibold text-foreground">ข้อมูลสมาชิก</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div><p className="text-sm text-muted">ชื่อ-นามสกุล</p><p className="mt-1 font-medium text-foreground">{profile.user.name}</p></div>
        <div><p className="text-sm text-muted">อีเมล</p><p className="mt-1 font-medium text-foreground">{profile.user.email}</p></div>
        <div><p className="text-sm text-muted">เบอร์โทรศัพท์</p><p className="mt-1 font-medium text-foreground">{profile.user.phone}</p></div>
        <div><p className="text-sm text-muted">สถานะ</p><p className="mt-1 font-medium text-foreground">{profile.status}</p></div>
        <div><p className="text-sm text-muted">วันเกิด</p><p className="mt-1 font-medium text-foreground">{formatThaiDate(profile.birthDate)}</p></div>
        <div><p className="text-sm text-muted">อาชีพ</p><p className="mt-1 font-medium text-foreground">{profile.occupation || "-"}</p></div>
        <div className="md:col-span-2"><p className="text-sm text-muted">ที่อยู่</p><p className="mt-1 font-medium text-foreground">{profile.address}</p></div>
        <div><p className="text-sm text-muted">ธนาคาร</p><p className="mt-1 font-medium text-foreground">{profile.bankName}</p></div>
        <div><p className="text-sm text-muted">เลขบัญชี</p><p className="mt-1 font-medium text-foreground">{profile.bankAccountNo}</p></div>
      </div>
    </div>
  );
}
