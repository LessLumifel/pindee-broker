import Link from "next/link";

type SiteFooterProps = {
  companyName: string;
  phone: string;
  email: string;
  lineId: string;
  address: string;
};

export function SiteFooter({
  companyName,
  phone,
  email,
  lineId,
  address,
}: SiteFooterProps) {
  return (
    <footer className="mt-auto border-t border-border bg-secondary text-white">
      <div className="section-container grid gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <h3 className="headline text-2xl font-semibold">{companyName}</h3>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/75">
            แพลตฟอร์มสำหรับเปรียบเทียบประกัน ขอใบเสนอราคา แจ้งชำระเงิน และบริหารงานนายหน้าในระบบเดียว
          </p>
          <div className="mt-6 space-y-2 text-sm text-white/80">
            <p>โทร: {phone}</p>
            <p>อีเมล: {email}</p>
            <p>LINE: {lineId}</p>
            <p>ที่อยู่: {address}</p>
          </div>
        </div>
        <div>
          <h4 className="font-semibold">ผลิตภัณฑ์</h4>
          <div className="mt-4 space-y-2 text-sm text-white/75">
            <Link href="/car-insurance" className="block hover:text-white">ประกันรถยนต์</Link>
            <Link href="/compulsory-insurance" className="block hover:text-white">พ.ร.บ.</Link>
            <Link href="/health-insurance" className="block hover:text-white">ประกันสุขภาพ</Link>
            <Link href="/travel-insurance" className="block hover:text-white">ประกันเดินทาง</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold">บริการสมาชิก</h4>
          <div className="mt-4 space-y-2 text-sm text-white/75">
            <Link href="/member/register" className="block hover:text-white">สมัครสมาชิก</Link>
            <Link href="/member/login" className="block hover:text-white">เข้าสู่ระบบ</Link>
            <Link href="/payment/notify" className="block hover:text-white">แจ้งชำระเงิน</Link>
            <Link href="/claim/car" className="block hover:text-white">แจ้งเคลมรถ</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold">กฎหมายและข้อมูลบริษัท</h4>
          <div className="mt-4 space-y-2 text-sm text-white/75">
            <Link href="/about" className="block hover:text-white">เกี่ยวกับเรา</Link>
            <Link href="/licenses" className="block hover:text-white">ใบอนุญาต</Link>
            <Link href="/privacy-policy" className="block hover:text-white">นโยบายความเป็นส่วนตัว</Link>
            <Link href="/cookie-policy" className="block hover:text-white">นโยบายคุกกี้</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
