import { LoginForm } from "@/components/forms/login-form";

export default function MemberLoginPage() {
  return (
    <section className="section-padding">
      <div className="section-container max-w-lg">
        <div className="card-base">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Member Login
          </p>
          <h1 className="headline mt-4 text-4xl font-semibold text-foreground">
            เข้าสู่ระบบสมาชิก
          </h1>
          <p className="mt-4 text-sm leading-7 text-muted">
            สำหรับสมาชิกนายหน้าที่ผ่านการอนุมัติแล้ว หรือผู้ดูแลระบบที่ต้องการเข้าใช้งานผ่านหน้าเดียวกัน
          </p>
          <div className="mt-8">
            <LoginForm />
          </div>
        </div>
      </div>
    </section>
  );
}
