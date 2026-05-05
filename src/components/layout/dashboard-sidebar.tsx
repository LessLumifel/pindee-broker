"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type Item = { href: string; label: string };

export function DashboardSidebar({
  title,
  items,
}: {
  title: string;
  items: Item[];
}) {
  const pathname = usePathname();

  return (
    <aside className="rounded-[2rem] border border-border bg-white p-5">
      <h2 className="headline text-2xl font-semibold text-foreground">{title}</h2>
      <nav className="mt-6 space-y-2">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block rounded-2xl px-4 py-3 text-sm font-medium",
                active
                  ? "bg-primary text-white"
                  : "text-foreground hover:bg-surface-muted"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
