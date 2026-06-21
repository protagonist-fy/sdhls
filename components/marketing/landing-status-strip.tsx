"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/marketing/reveal";

const METRICS = [
  { label: "API Latency", base: 38, unit: "ms", jitter: 6 },
  { label: "Databse Syncing", base: 99.98, unit: "%", jitter: 0.02, decimals: 2 },
  { label: "Active sessions", base: 12, unit: "", jitter: 3 },
];

function LiveMetric({ metric }: { metric: (typeof METRICS)[number] }) {
  const [value, setValue] = useState(metric.base);

  useEffect(() => {
    const id = setInterval(() => {
      const delta = (Math.random() - 0.5) * 2 * metric.jitter;
      setValue(Math.max(0, metric.base + delta));
    }, 2200);
    return () => clearInterval(id);
  }, [metric]);

  return (
    <div className="flex items-center gap-2.5">
      <span className="relative flex size-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
        <span className="relative inline-flex size-1.5 rounded-full bg-success" />
      </span>
      <span className="text-text-faint">{metric.label}</span>
      <span className="font-mono text-text tabular-nums">
        {value.toFixed(metric.decimals ?? 0)}
        {metric.unit}
      </span>
    </div>
  );
}

export function LandingStatusStrip() {
  return (
    <Reveal>
      <div className="border-y border-border bg-surface/40">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 py-3 text-[12px] sm:justify-between">
          <span className="hidden text-text-faint sm:inline">System status</span>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {METRICS.map((m) => (
              <LiveMetric key={m.label} metric={m} />
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
