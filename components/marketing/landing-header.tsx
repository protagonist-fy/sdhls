"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export function LandingHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-all duration-300",
        scrolled
          ? "border-border bg-bg/80 backdrop-blur-md shadow-sm shadow-black/20"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex size-7 items-center justify-center rounded-md bg-accent/15 transition-transform duration-200 group-hover:scale-105 group-hover:rotate-6">
            <Mail className="size-4 text-accent-hover" />
          </div>
          <span className="text-[13px] font-semibold text-text">Unknown Aged</span>
        </Link>

        <nav className="flex items-center gap-1">
          <a
            href="/login"
            className="rounded-lg border border-border-strong bg-surface-raised px-3.5 py-2 text-[13px] font-medium text-text transition-colors hover:border-text-faint"
          >
            Sign in
          </a>
        </nav>
      </div>
    </header>
  );
}
