import type { ReactNode } from "react";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { memberNavItems } from "@/lib/dashboard-nav";
import { requireMemberUser } from "@/lib/server-auth";

export const dynamic = "force-dynamic";

export default async function MemberLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await requireMemberUser();

  return (
    <div className="min-h-screen bg-surface-muted">
      <div className="section-container grid gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
        <DashboardSidebar title="Member Center" items={memberNavItems} />
        <main className="space-y-6">
          <div className="rounded-[2rem] border border-border bg-white px-6 py-5">
            <p className="text-sm text-muted">ยินดีต้อนรับ</p>
            <h1 className="headline text-3xl font-semibold text-foreground">
              {session.user.name}
            </h1>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
