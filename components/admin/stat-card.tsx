"use client";

import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

function useCountUp(target: number, duration = 900) {
  const [value, setValue] = useState(0);
  const prevTarget = useRef(0);

  useEffect(() => {
    const start = prevTarget.current;
    const delta = target - start;
    if (delta === 0) return;
    const t0 = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const progress = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(start + delta * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
      else prevTarget.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}

export function StatCard({
  label,
  value,
  icon: Icon,
  tone = "default",
}: {
  label: string;
  value: number | string;
  icon: LucideIcon;
  tone?: "default" | "accent";
}) {
  const isNumeric = typeof value === "number";
  const animated = useCountUp(isNumeric ? value : 0);

  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-surface p-4 transition-colors duration-200 hover:border-border-strong">
      <div
        className={cn(
          "pointer-events-none absolute -right-6 -top-6 size-20 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100",
          tone === "accent" ? "bg-accent/20" : "bg-text-faint/10",
        )}
      />
      <div className="relative flex items-center justify-between">
        <p className="text-[12.5px] font-medium text-text-muted">{label}</p>
        <Icon
          className={cn("size-4", tone === "accent" ? "text-accent-hover" : "text-text-faint")}
        />
      </div>
      <p className="relative mt-2 font-mono text-2xl font-semibold text-text">
        {isNumeric ? animated.toLocaleString() : value}
      </p>
    </div>
  );
}
