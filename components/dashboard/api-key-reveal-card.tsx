"use client";

import { useState } from "react";
import { Copy, Check, TriangleAlert, KeyRound } from "lucide-react";

export function ApiKeyRevealCard({ apiKey, onDismiss }: { apiKey: string; onDismiss: () => void }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="animate-fade-up animate-attention-pulse relative overflow-hidden rounded-xl border border-amber/30 border-l-[3px] border-l-amber bg-surface">
      <div className="border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <KeyRound className="size-3.5 text-amber" />
          <p className="text-[12.5px] font-medium text-amber">Your new API key</p>
        </div>
      </div>

      <div className="space-y-3 p-4">
        <button
          onClick={handleCopy}
          className="group flex w-full items-center justify-between gap-2 rounded-md border border-border-strong bg-bg/60 px-3 py-2.5 text-left transition-colors hover:border-amber/40"
        >
          <span className="truncate font-mono text-[13px] text-text">{apiKey}</span>
          {copied ? (
            <Check className="size-3.5 shrink-0 text-success" />
          ) : (
            <Copy className="size-3.5 shrink-0 text-text-faint group-hover:text-amber" />
          )}
        </button>

        <div className="flex items-start gap-2 rounded-md bg-amber-dim/40 px-3 py-2">
          <TriangleAlert className="mt-0.5 size-3.5 shrink-0 text-amber" />
          <p className="text-[12px] leading-relaxed text-amber/90">
            This is the only time the full key is shown. Store it in a password manager or
            secrets vault — Unknown Aged only keeps a masked copy from here on.
          </p>
        </div>

        <button
          onClick={onDismiss}
          className="w-full rounded-md border border-border-strong py-1.5 text-[12.5px] font-medium text-text-muted transition-colors hover:bg-surface-raised hover:text-text"
        >
          Got it, hide key
        </button>
      </div>
    </div>
  );
}
