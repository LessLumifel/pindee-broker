export default function MemberPostalTrackingPage() {
  return (
    <div className="card-base space-y-5">
      <h2 className="text-2xl font-semibold text-foreground">ติดตามเอกสารไปรษณีย์</h2>
      <p className="text-sm leading-7 text-muted">
        MVP นี้เตรียมหน้าไว้สำหรับเชื่อมเลขพัสดุหรือการจัดส่งกรมธรรม์ในอนาคต โดยปัจจุบันใช้เป็นพื้นที่แจ้ง workflow ให้สมาชิกทราบ
      </p>
      <div className="rounded-2xl bg-surface-muted p-4 text-sm leading-7 text-muted">
        1. เมื่อสถานะ quote เปลี่ยนเป็น <strong>policy_issued</strong> ผู้ดูแลสามารถเพิ่มเลขพัสดุในเฟสถัดไป
        <br />
        2. สมาชิกสามารถเข้ามาตรวจสอบประวัติการจัดส่งหรือขอให้จัดส่งใหม่ได้ผ่านทีมงาน
      </div>
    </div>
  );
}
