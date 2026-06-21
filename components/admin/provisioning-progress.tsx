"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const STAGES = ["Generating credentials", "Creating in Backend", "Finalizing"];

export function ProvisioningProgress({ active }: { active: boolean }) {
  const [stage, setStage] = useState(0);
  const wasActive = useRef(false);

  useEffect(() => {
    if (!active) {
      wasActive.current = false;
      return;
    }
    if (!wasActive.current) {
      wasActive.current = true;
      setStage(0);
    }
    // Visual-only pacing through stages while the real request is in flight.
    // Caps below the last stage so it never claims "done" before the
    // response actually arrives — the parent flips `active` off on success.
    const timers = [
      setTimeout(() => setStage(1), 450),
      setTimeout(() => setStage(2), 950),
    ];
    return () => timers.forEach(clearTimeout);
  }, [active]);

  if (!active) return null;

  return (
    <div className="animate-fade-in space-y-2.5 rounded-lg border border-border-strong bg-surface-raised p-3.5">
      {STAGES.map((label, i) => {
        const done = i < stage;
        const current = i === stage;
        return (
          <div key={label} className="flex items-center gap-2.5">
            <span
              className={cn(
                "flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                done && "border-success bg-success/20",
                current && "border-accent",
                !done && !current && "border-border-strong",
              )}
            >
              {done && <Check className="size-2.5 text-success" />}
              {current && <Loader2 className="size-2.5 animate-spin text-accent-hover" />}
            </span>
            <span
              className={cn(
                "text-[12.5px] transition-colors duration-300",
                done ? "text-text-muted" : current ? "text-text" : "text-text-faint",
              )}
            >
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
