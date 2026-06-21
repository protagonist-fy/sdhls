"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Mail, LogOut, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/mailboxes", label: "Mailboxes", icon: Mail },
];

function LiveClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    function tick() {
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "UTC",
        }),
      );
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Avoid SSR/client mismatch — render nothing until mounted client-side.
  if (!time) return <span className="font-mono text-[11px] text-text-faint">--:--:--</span>;
  return <span className="font-mono text-[11px] text-text-faint tabular-nums">{time} UTC</span>;
}

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    document.cookie = "ua_admin=; Max-Age=0; path=/";
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-border bg-surface lg:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-border px-5">
          <div className="group flex size-7 items-center justify-center rounded-md bg-accent/15 transition-transform duration-300 hover:rotate-[360deg]">
            <ShieldCheck className="size-4 text-accent-hover" />
          </div>
          <div>
            <p className="text-[13px] font-semibold leading-none text-text">Unknown Aged Admin</p>
            <p className="mt-1 flex items-center gap-1.5 text-[11px] leading-none text-text-faint">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-success" />
              </span>
              unknownaged.xyz
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-0.5 px-3 py-4">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition-all duration-200",
                  active
                    ? "bg-accent-dim/40 text-accent-hover"
                    : "text-text-muted hover:bg-surface-raised hover:text-text hover:translate-x-0.5",
                )}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-accent" />
                )}
                <item.icon className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-border p-3">
          <div className="mb-2 flex items-center justify-between px-3">
            <span className="text-[10.5px] uppercase tracking-wide text-text-faint">Session</span>
            <LiveClock />
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-text-muted transition-colors hover:bg-danger-dim/40 hover:text-danger"
          >
            <LogOut className="size-4" />
            End admin session
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-surface/95 px-4 backdrop-blur lg:hidden">
        <div className="flex items-center gap-2">
          <div className="flex size-6 items-center justify-center rounded-md bg-accent/15">
            <ShieldCheck className="size-3.5 text-accent-hover" />
          </div>
          <p className="text-[13px] font-semibold text-text">Unknown Aged Admin</p>
        </div>
        <button onClick={handleLogout} className="text-text-faint hover:text-danger">
          <LogOut className="size-4" />
        </button>
      </div>
      <nav className="fixed inset-x-0 top-14 z-40 flex border-b border-border bg-surface/95 px-2 backdrop-blur lg:hidden">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex-1 border-b-2 px-3 py-2.5 text-center text-[12.5px] font-medium transition-colors",
                active
                  ? "border-accent text-text"
                  : "border-transparent text-text-faint hover:text-text-muted",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="h-[88px] lg:hidden" />
    </>
  );
}
