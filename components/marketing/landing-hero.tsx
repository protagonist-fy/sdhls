"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const FAKE_LOG_LINES = [
  "Generating Your Mail...",
  "→ Generated  9f2k1lm0qz@unknownaged.xyz",
  "→ Res: mailbox created  ✓",
  "Generating API Key",
  "→ Generated  mk_live_••••••••••••91cd",
];

function MeshBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="animate-float-slow absolute -top-24 left-[8%] size-72 rounded-full opacity-[0.18] blur-[90px]"
        style={{ background: "radial-gradient(circle, #6366f1, transparent 70%)" }}
      />
      <div
        className="animate-float-slower absolute top-10 right-[10%] size-96 rounded-full opacity-[0.14] blur-[100px]"
        style={{ background: "radial-gradient(circle, #818cf8, transparent 70%)" }}
      />
      <div
        className="animate-float-slow absolute bottom-0 left-[30%] size-80 rounded-full opacity-[0.1] blur-[110px]"
        style={{ background: "radial-gradient(circle, #f59e0b, transparent 70%)", animationDelay: "2s" }}
      />
      <div className="bg-grid absolute inset-0 opacity-[0.12] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
    </div>
  );
}

function TerminalSignature() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [cycle, setCycle] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (visibleLines < FAKE_LOG_LINES.length) {
      const t = setTimeout(() => setVisibleLines((v) => v + 1), 480);
      return () => clearTimeout(t);
    }
    const hold = setTimeout(() => {
      setVisibleLines(0);
      setCycle((c) => c + 1);
    }, 3200);
    return () => clearTimeout(hold);
  }, [visibleLines]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -6, y: px * 8 });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.3s ease-out",
      }}
      className="relative w-full max-w-md"
    >
      <div className="absolute -inset-px rounded-xl bg-gradient-to-br from-accent/40 via-transparent to-amber/20 opacity-60 blur-sm" />
      <div className="relative overflow-hidden rounded-xl border border-border bg-surface shadow-2xl shadow-black/50">
        <div className="absolute inset-x-0 top-0 h-px overflow-hidden">
          <div className="animate-scan h-px w-1/3 bg-gradient-to-r from-transparent via-accent to-transparent" />
        </div>
        <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-[11.5px] text-text-faint">root@admin</span>
          <span className="ml-auto flex items-center gap-1 text-[10px] text-text-faint">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-success" />
            </span>
            live
          </span>
        </div>
        <div key={cycle} className="space-y-1.5 p-4 font-mono text-[12.5px] min-h-[122px]">
          {FAKE_LOG_LINES.slice(0, visibleLines).map((line, i) => (
            <p
              key={i}
              className={
                line.startsWith("→")
                  ? "animate-fade-in text-success"
                  : "animate-fade-in text-text-muted"
              }
            >
              {line}
            </p>
          ))}
          {visibleLines < FAKE_LOG_LINES.length && (
            <span className="inline-block h-3.5 w-1.5 animate-pulse bg-accent" />
          )}
        </div>
      </div>
    </div>
  );
}

function CountUp({ to, suffix = "", duration = 1400 }: { to: number; suffix?: string; duration?: number }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function start() {
      if (started.current) return;
      started.current = true;
      const t0 = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(eased * to));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    const rect = el.getBoundingClientRect();
    const alreadyVisible =
      rect.top < (window.innerHeight || document.documentElement.clientHeight) && rect.bottom > 0;
    if (alreadyVisible) {
      start();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          start();
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);

    const fallback = setTimeout(start, 1500);
    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className="font-mono">
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

export function LandingHero() {
  return (
    <section className="relative overflow-hidden px-5 pt-20 pb-20 lg:pt-28 lg:pb-24">
      <MeshBackground />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <div className="animate-fade-up">
          <div
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-1 text-[12px] text-text-muted"
            style={{ animationDelay: "0ms" }}
          >
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-success" />
            </span>
            Running on Servers
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-text lg:text-5xl">
            Private mail infrastructure,
            <br />
            <span className="bg-gradient-to-r from-accent-hover via-accent to-accent-hover bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-shift">
              provisioned in seconds.
            </span>
          </h1>

          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-text-muted">
            mail.unknownaged.xyz provisions mailboxes on <span className="font-mono text-text">unknownaged.xyz</span> and
            gives every inbox its own scoped API key — no shared credentials, no manual setup.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="/login"
              className="group relative inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-lg bg-accent px-6 text-[15px] font-medium text-white shadow-[0_0_0_1px_rgba(99,102,241,0.4)] transition-all duration-150 hover:bg-accent-hover hover:shadow-[0_0_24px_-4px_rgba(99,102,241,0.6)] active:scale-[0.98]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Sign in to your mailbox</span>
              <ArrowRight className="relative size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>
          </div>

          <p className="mt-6 text-[12.5px] text-text-faint">
            No self-signup — mailboxes are provisioned by an administrator.
          </p>

          <div className="mt-10 flex gap-8 border-t border-border pt-6">
            <div>
              <p className="text-xl font-semibold text-text">
                <CountUp to={1} suffix=" key" />
              </p>
              <p className="text-[12px] text-text-faint">per mailbox, always</p>
            </div>
            <div>
              <p className="text-xl font-semibold text-text">
                <CountUp to={2} suffix="s" />
              </p>
              <p className="text-[12px] text-text-faint">avg. provision time</p>
            </div>
            <div>
              <p className="text-xl font-semibold text-text">
                <CountUp to={0} />
              </p>
              <p className="text-[12px] text-text-faint">Active Users</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end" style={{ perspective: "1000px" }}>
          <TerminalSignature />
        </div>
      </div>
    </section>
  );
}
