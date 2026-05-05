import type { Metadata } from "next";
import { Noto_Sans_Thai, Pridi } from "next/font/google";
import "./globals.css";
import { DEFAULT_COMPANY_SETTINGS } from "@/lib/site-content";

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-sans-thai",
  subsets: ["thai", "latin"],
});

const pridi = Pridi({
  variable: "--font-pridi",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: DEFAULT_COMPANY_SETTINGS.companyName,
    template: `%s | ${DEFAULT_COMPANY_SETTINGS.companyName}`,
  },
  description:
    "แพลตฟอร์มนายหน้าประกันภัยออนไลน์สำหรับขอใบเสนอราคา แจ้งชำระเงิน แจ้งเคลม และบริหารงานหน้าบ้าน-หลังบ้านในระบบเดียว",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${notoSansThai.variable} ${pridi.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
