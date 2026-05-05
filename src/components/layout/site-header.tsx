"use client";

import Link from "next/link";
import { Menu, PhoneCall, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { NAV_ITEMS } from "@/lib/site-content";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  companyName: string;
  phone: string;
};

export function SiteHeader({ companyName, phone }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-white/85 backdrop-blur-xl">
      <div className="section-container flex items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="headline text-lg font-semibold text-foreground">{companyName}</p>
            <p className="text-xs text-muted">Insurance broker platform</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => (
            <div key={item.href} className="group relative">
              <Link href={item.href} className="text-sm font-medium text-foreground hover:text-primary">
                {item.label}
              </Link>
              {item.children ? (
                <div className="invisible absolute left-0 top-full mt-4 min-w-64 rounded-3xl border border-border bg-white p-3 opacity-0 shadow-[0_18px_50px_-35px_rgba(8,44,35,0.45)] transition-all group-hover:visible group-hover:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block rounded-2xl px-4 py-3 text-sm text-foreground hover:bg-surface-muted hover:text-primary"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${phone}`}
            className="inline-flex items-center gap-2 rounded-2xl border border-border bg-white px-4 py-2 text-sm font-medium text-foreground"
          >
            <PhoneCall className="h-4 w-4 text-primary" />
            {phone}
          </a>
          <Link
            href="/quote/car"
            className="inline-flex h-11 items-center justify-center rounded-2xl bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-strong"
          >
            เช็คเบี้ยประกันรถยนต์
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Open menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div className={cn("border-t border-border bg-white px-4 py-4 lg:hidden", open ? "block" : "hidden")}>
        <div className="section-container space-y-2">
          {NAV_ITEMS.map((item) => (
            <div key={item.href} className="rounded-2xl border border-border bg-surface p-3">
              <Link href={item.href} className="font-medium text-foreground" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
              {item.children ? (
                <div className="mt-3 space-y-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block rounded-xl px-3 py-2 text-sm text-muted hover:bg-white"
                      onClick={() => setOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          <Link
            href="/quote/car"
            onClick={() => setOpen(false)}
            className="inline-flex h-11 w-full items-center justify-center rounded-2xl bg-primary px-5 text-sm font-semibold text-white"
          >
            เช็คเบี้ยประกันรถยนต์
          </Link>
        </div>
      </div>
    </header>
  );
}
