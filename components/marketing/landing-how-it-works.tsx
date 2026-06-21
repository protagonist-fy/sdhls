"use client";

import { useEffect, useRef, useState } from "react";
import { ShieldCheck, Mail, KeyRound, Webhook } from "lucide-react";
import { Reveal } from "@/components/marketing/reveal";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: ShieldCheck,
    title: "Admin provisions",
    description: "Admin makes sure that each and every mail is operational.",
  },
  {
    icon: Mail,
    title: "Backend creates the inbox",
    description: "A real mailbox goes live on unknownaged.xyz with a random password.",
  },
  {
    icon: KeyRound,
    title: "Mailbox owner signs in",
    description: "User logs in with that address and password",
  },
  {
    icon: Webhook,
    title: "One key, scoped to one inbox",
    description: "They generate an API key that authenticates as that mailbox.",
  },
];

export function LandingHowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    function activate() {
      steps.forEach((_, i) => {
        setTimeout(() => setActive(i), i * 350);
      });
    }

    const rect = el.getBoundingClientRect();
    const alreadyVisible =
      rect.top < (window.innerHeight || document.documentElement.clientHeight) && rect.bottom > 0;
    if (alreadyVisible) {
      activate();
      return;
    }

    let settled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !settled) {
          settled = true;
          activate();
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);

    const fallback = setTimeout(() => {
      if (!settled) {
        settled = true;
        activate();
      }
    }, 1500);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, []);

  return (
    <section className="border-t border-border px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-lg">
          <h2 className="text-2xl font-semibold tracking-tight text-text">From provision to API call</h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-text-muted">
            Four steps, no self-signup anywhere in the chain.
          </p>
        </Reveal>

        <div ref={containerRef} className="relative mt-14">
          {/* connecting line */}
          <div className="absolute left-[19px] top-2 bottom-2 hidden w-px bg-border-strong sm:block lg:left-0 lg:right-0 lg:top-5 lg:h-px lg:w-auto lg:bottom-auto" />
          <div
            className="absolute left-[19px] top-2 hidden w-px bg-accent transition-all duration-700 ease-out sm:block lg:left-0 lg:top-5 lg:h-px lg:w-auto"
            style={{
              height: active >= 0 ? `${Math.min(active + 1, steps.length) * 25}%` : "0%",
            }}
          />

          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, i) => (
              <div key={step.title} className="relative flex gap-4 lg:flex-col lg:gap-0">
                <div
                  className={cn(
                    "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 bg-bg transition-all duration-500",
                    active >= i
                      ? "border-accent text-accent-hover scale-100"
                      : "border-border-strong text-text-faint scale-90",
                  )}
                >
                  <step.icon className="size-4" />
                </div>
                <div
                  className={cn(
                    "transition-all duration-500 lg:mt-4",
                    active >= i ? "opacity-100 translate-x-0" : "opacity-40 -translate-x-1 lg:translate-x-0 lg:-translate-y-1",
                  )}
                >
                  <p className="text-[11px] font-mono text-text-faint">0{i + 1}</p>
                  <h3 className="mt-0.5 text-[14px] font-semibold text-text">{step.title}</h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-text-muted lg:max-w-[22ch]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
