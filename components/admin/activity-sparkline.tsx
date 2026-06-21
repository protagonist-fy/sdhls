"use client";

import { useEffect, useMemo, useState } from "react";
import type { Mailbox } from "@/types";

function bucketize(mailboxes: Mailbox[], buckets = 12) {
  if (mailboxes.length === 0) return Array(buckets).fill(0);
  const times = mailboxes.map((m) => new Date(m.createdAt).getTime());
  const min = Math.min(...times);
  const max = Math.max(...times, min + 1);
  const span = max - min || 1;
  const counts = Array(buckets).fill(0);
  for (const t of times) {
    const idx = Math.min(buckets - 1, Math.floor(((t - min) / span) * buckets));
    counts[idx]++;
  }
  return counts;
}

export function ActivitySparkline({ mailboxes }: { mailboxes: Mailbox[] }) {
  const counts = useMemo(() => bucketize(mailboxes), [mailboxes]);
  const max = Math.max(...counts, 1);
  const width = 280;
  const height = 56;
  const step = width / (counts.length - 1 || 1);

  const points = counts.map((c, i) => {
    const x = i * step;
    const y = height - (c / max) * (height - 8) - 4;
    return [x, y];
  });

  const linePath = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x},${y}`).join(" ");
  const areaPath = `${linePath} L${width},${height} L0,${height} Z`;

  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDrawn(true), 50);
    return () => clearTimeout(t);
  }, [counts]);

  const pathLength = 600; // approximation, generous enough for stroke-dash trick

  if (mailboxes.length === 0) {
    return (
      <div className="flex h-14 items-center justify-center text-[11.5px] text-text-faint">
        No activity yet
      </div>
    );
  }

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-14 w-full overflow-visible">
      <defs>
        <linearGradient id="sparkline-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#sparkline-fill)" className="transition-opacity duration-700" style={{ opacity: drawn ? 1 : 0 }} />
      <path
        d={linePath}
        fill="none"
        stroke="#818cf8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: pathLength,
          strokeDashoffset: drawn ? 0 : pathLength,
          transition: "stroke-dashoffset 1.1s ease-out",
        }}
      />
      {points.map(([x, y], i) =>
        counts[i] > 0 ? (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="2.5"
            fill="#818cf8"
            className="transition-opacity duration-500"
            style={{ opacity: drawn ? 1 : 0, transitionDelay: `${600 + i * 30}ms` }}
          />
        ) : null,
      )}
    </svg>
  );
}
