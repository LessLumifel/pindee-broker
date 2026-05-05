import { saveBankAccountAction, saveSettingsAction } from "@/app/actions/admin";
import { SubmitButton } from "@/components/ui/submit-button";
import { getSiteSettings } from "@/lib/queries";
import { prisma } from "@/lib/prisma";

export default async function AdminSettingsPage() {
  const [settings, bankAccounts] = await Promise.all([
    getSiteSettings(),
    prisma.bankAccount.findMany({ orderBy: [{ sortOrder: "asc" }, { bankName: "asc" }] }),
  ]);

  const socialLinks = settings.socialLinks as {
    facebook?: string;
    line?: string;
    website?: string;
  };

  return (
    <div className="space-y-6">
      <form action={saveSettingsAction} className="card-base space-y-4">
        <h2 className="text-2xl font-semibold text-foreground">ข้อมูลบริษัท</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div><label className="label-base">ชื่อบริษัท</label><input name="companyName" defaultValue={settings.companyName} className="input-base" /></div>
          <div><label className="label-base">โทรศัพท์</label><input name="phone" defaultValue={settings.phone} className="input-base" /></div>
          <div><label className="label-base">อีเมล</label><input name="email" defaultValue={settings.email} className="input-base" /></div>
          <div><label className="label-base">LINE ID</label><input name="lineId" defaultValue={settings.lineId} className="input-base" /></div>
          <div className="md:col-span-2"><label className="label-base">ที่อยู่</label><textarea name="address" defaultValue={settings.address} className="input-base min-h-24" /></div>
          <div><label className="label-base">Facebook URL</label><input name="facebook" defaultValue={socialLinks.facebook || ""} className="input-base" /></div>
          <div><label className="label-base">LINE URL</label><input name="lineUrl" defaultValue={socialLinks.line || ""} className="input-base" /></div>
          <div className="md:col-span-2"><label className="label-base">Website URL</label><input name="website" defaultValue={socialLinks.website || ""} className="input-base" /></div>
        </div>
        <SubmitButton label="บันทึกการตั้งค่า" />
      </form>

      <div className="card-base space-y-4">
        <h2 className="text-2xl font-semibold text-foreground">บัญชีรับชำระ</h2>
        <form action={saveBankAccountAction} className="grid gap-4 md:grid-cols-2">
          <div><label className="label-base">ธนาคาร</label><input name="bankName" className="input-base" /></div>
          <div><label className="label-base">ชื่อบัญชี</label><input name="accountName" className="input-base" /></div>
          <div><label className="label-base">เลขที่บัญชี</label><input name="accountNo" className="input-base" /></div>
          <div><label className="label-base">สาขา</label><input name="branch" className="input-base" /></div>
          <div><label className="label-base">ลำดับ</label><input name="sortOrder" type="number" defaultValue="0" className="input-base" /></div>
          <label className="flex items-center gap-3 rounded-2xl border border-border bg-surface-muted px-4 py-3 text-sm">
            <input type="checkbox" name="isActive" defaultChecked className="h-5 w-5" />
            ใช้งานอยู่
          </label>
          <div className="md:col-span-2">
            <SubmitButton label="เพิ่มบัญชีรับชำระ" />
          </div>
        </form>
        <div className="overflow-x-auto">
          <table className="data-table min-w-full">
            <thead>
              <tr>
                <th>ธนาคาร</th>
                <th>ชื่อบัญชี</th>
                <th>เลขที่บัญชี</th>
                <th>สาขา</th>
                <th>สถานะ</th>
              </tr>
            </thead>
            <tbody>
              {bankAccounts.map((account) => (
                <tr key={account.id}>
                  <td>{account.bankName}</td>
                  <td>{account.accountName}</td>
                  <td>{account.accountNo}</td>
                  <td>{account.branch || "-"}</td>
                  <td>{account.isActive ? "active" : "inactive"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
