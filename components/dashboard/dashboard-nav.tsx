"use client";

import { useRouter } from "next/navigation";
import { Mail, LogOut } from "lucide-react";
import { api } from "@/lib/api-client";

export function DashboardNav({ email }: { email: string }) {
  const router = useRouter();

  async function handleLogout() {
    await api.auth.logout();
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5 lg:px-8">
        <a href="/dashboard" className="flex items-center gap-2.5">
          <div className="flex size-7 items-center justify-center rounded-md bg-accent/15">
            <Mail className="size-4 text-accent-hover" />
          </div>
          <span className="text-[13px] font-semibold text-text">Unknown Aged</span>
        </a>

        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-2 font-mono text-[12.5px] text-text-muted sm:flex">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-success" />
            </span>
            {email}
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium text-text-muted transition-colors hover:bg-surface-raised hover:text-text"
          >
            <LogOut className="size-3.5" />
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
