import type { ReactNode } from "react";
import { FloatingActions } from "@/components/layout/floating-actions";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getSiteSettings } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <div className="page-shell flex min-h-screen flex-col">
      <SiteHeader companyName={settings.companyName} phone={settings.phone} />
      {children}
      <SiteFooter
        companyName={settings.companyName}
        phone={settings.phone}
        email={settings.email}
        lineId={settings.lineId}
        address={settings.address}
      />
      <FloatingActions lineId={settings.lineId} />
    </div>
  );
}
