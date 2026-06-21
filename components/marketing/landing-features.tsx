"use client";

import { useRef, useState } from "react";
import { KeyRound, Lock, Zap, Server } from "lucide-react";
import { Reveal } from "@/components/marketing/reveal";

const features = [
  {
    icon: Zap,
    title: "Instant provisioning",
    description:
      "Credentials are random, unique, and ready to be accessed immediately.",
  },
  {
    icon: KeyRound,
    title: "One key per mailbox",
    description:
      "Every inbox gets exactly one API key, scoped to itself.",
  },
  {
    icon: Lock,
    title: "Shown once, stored never",
    description:
      "Passwords and keys are stored in the form of hashes.",
  },
  {
    icon: Server,
    title: "Built With Love",
    description:
      "Unknown Aged is a clean control layer over infrastructure you already trust.",
  },
];

function SpotlightCard({ feature, delay }: { feature: (typeof features)[number]; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }

  return (
    <Reveal delay={delay} className="bg-bg">
      <div
        ref={ref}
        onMouseMove={handleMove}
        className="group relative h-full overflow-hidden p-6 transition-colors duration-200 hover:bg-surface"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(180px circle at ${pos.x}% ${pos.y}%, rgba(99,102,241,0.1), transparent 70%)`,
          }}
        />
        <div className="relative flex size-9 items-center justify-center rounded-lg bg-surface-raised transition-transform duration-300 group-hover:scale-110 group-hover:bg-accent/15">
          <feature.icon className="size-4 text-accent-hover" />
        </div>
        <h3 className="relative mt-4 text-[14.5px] font-semibold text-text">{feature.title}</h3>
        <p className="relative mt-1.5 text-[13px] leading-relaxed text-text-muted">
          {feature.description}
        </p>
      </div>
    </Reveal>
  );
}

export function LandingFeatures() {
  return (
    <section className="border-t border-border px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-lg">
          <h2 className="text-2xl font-semibold tracking-tight text-text">
            The console for unknownaged.xyz
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-text-muted">
            A minimal layer between you and Mailcow: provision mailboxes, issue scoped API
            access, and keep credentials out of chat logs and spreadsheets.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
          {features.map((f, i) => (
            <SpotlightCard key={f.title} feature={f} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}
