import { LoginForm } from "@/components/forms/login-form";

export default function AdminLoginPage() {
  return (
    <section className="section-padding">
      <div className="section-container max-w-lg">
        <div className="card-base">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Admin Login
          </p>
          <h1 className="headline mt-4 text-4xl font-semibold text-foreground">
            เข้าสู่ระบบผู้ดูแล
          </h1>
          <p className="mt-4 text-sm leading-7 text-muted">
            ใช้บัญชี admin หรือ super admin สำหรับจัดการสินค้า ใบเสนอราคา สมาชิก การชำระเงิน และบทความ
          </p>
          <div className="mt-8">
            <LoginForm admin />
          </div>
        </div>
      </div>
    </section>
  );
}
