import { PageHero } from "@/components/shared/page-hero";
import { getBankAccounts } from "@/lib/queries";

export default async function BankAccountPage() {
  const bankAccounts = await getBankAccounts();

  return (
    <div className="pb-16">
      <PageHero
        eyebrow="Payments"
        title="บัญชีรับชำระและ QR Placeholder"
        description="แสดงบัญชีรับชำระจากฐานข้อมูลเพื่อใช้ประกอบการโอน พร้อมคำเตือนให้ตรวจสอบชื่อบัญชีก่อนทุกครั้ง"
      />
      <section className="section-padding py-0">
        <div className="section-container grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            {bankAccounts.map((account) => (
              <div key={account.accountNo} className="card-base">
                <p className="text-sm font-semibold text-primary">{account.bankName}</p>
                <h2 className="mt-2 text-2xl font-semibold text-foreground">{account.accountName}</h2>
                <p className="mt-2 text-sm text-muted">เลขที่บัญชี: {account.accountNo}</p>
                <p className="text-sm text-muted">สาขา: {account.branch || "ไม่ระบุ"}</p>
              </div>
            ))}
          </div>
          <div className="card-base">
            <div className="flex h-72 items-center justify-center rounded-[2rem] border border-dashed border-border bg-surface-muted text-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">QR Placeholder</p>
                <p className="mt-3 text-sm leading-7 text-muted">
                  พื้นที่สำหรับ QR ชำระเงินจริงใน production
                </p>
              </div>
            </div>
            <div className="mt-6 rounded-2xl bg-red-50 px-4 py-4 text-sm leading-7 text-danger">
              โปรดตรวจสอบชื่อบัญชีผู้รับเงินให้ตรงกับชื่อบริษัทก่อนโอนทุกครั้ง และเก็บหลักฐานการชำระเงินไว้เพื่อแจ้งในระบบ
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
