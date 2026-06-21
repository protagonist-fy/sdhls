"use client";

import { useState } from "react";
import { Copy, Check, TriangleAlert, Mail } from "lucide-react";
import type { Mailbox } from "@/types";
import { cn } from "@/lib/utils";

function CopyField({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-wide text-text-faint">{label}</p>
      <button
        onClick={handleCopy}
        className="group mt-1 flex w-full items-center justify-between gap-2 rounded-md border border-border-strong bg-bg/60 px-3 py-2 text-left transition-colors hover:border-amber/40"
      >
        <span className="truncate font-mono text-[13px] text-text">{value}</span>
        {copied ? (
          <Check className="size-3.5 shrink-0 text-success" />
        ) : (
          <Copy className="size-3.5 shrink-0 text-text-faint group-hover:text-amber" />
        )}
      </button>
    </div>
  );
}

export function CredentialRevealCard({
  mailbox,
  onDismiss,
}: {
  mailbox: Mailbox;
  onDismiss?: () => void;
}) {
  return (
    <div
      className={cn(
        "animate-fade-up animate-attention-pulse relative overflow-hidden rounded-xl border border-amber/30 bg-surface",
        "border-l-[3px] border-l-amber",
      )}
    >
      <div className="relative overflow-hidden border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Mail className="size-3.5 text-amber" />
          <p className="text-[12.5px] font-medium text-amber">New mailbox provisioned</p>
        </div>
      </div>

      <div className="space-y-3 p-4">
        <CopyField label="Email" value={mailbox.email} />
        <CopyField label="Password" value={mailbox.password ?? "—"} />

        <div className="flex items-start gap-2 rounded-md bg-amber-dim/40 px-3 py-2">
          <TriangleAlert className="mt-0.5 size-3.5 shrink-0 text-amber" />
          <p className="text-[12px] leading-relaxed text-amber/90">
            This password is shown once and isn&apos;t stored anywhere retrievable. Copy it now and
            hand it off securely — Unknown Aged can&apos;t recover it later.
          </p>
        </div>

        {onDismiss && (
          <button
            onClick={onDismiss}
            className="w-full rounded-md border border-border-strong py-1.5 text-[12.5px] font-medium text-text-muted transition-colors hover:bg-surface-raised hover:text-text"
          >
            Got it, hide credentials
          </button>
        )}
      </div>
    </div>
  );
}
