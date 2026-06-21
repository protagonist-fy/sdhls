import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "success" | "danger" | "accent" | "amber";

const toneClasses: Record<Tone, string> = {
  neutral: "bg-surface-raised text-text-muted border-border-strong",
  success: "bg-success-dim text-success border-success/30",
  danger: "bg-danger-dim text-danger border-danger/30",
  accent: "bg-accent-dim text-accent-hover border-accent/30",
  amber: "bg-amber-dim text-amber border-amber/30",
};

export function Badge({
  className,
  tone = "neutral",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[12px] font-medium",
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  );
}
