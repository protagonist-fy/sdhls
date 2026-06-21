"use client";

import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  loading,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-fade-in">
      <div className="w-full max-w-sm rounded-xl border border-border bg-surface p-5 shadow-2xl shadow-black/40">
        <div className="flex size-9 items-center justify-center rounded-lg bg-danger-dim">
          <TriangleAlert className="size-4 text-danger" />
        </div>
        <h2 className="mt-3 text-[15px] font-semibold text-text">{title}</h2>
        <p className="mt-1.5 text-[13px] leading-relaxed text-text-muted">{description}</p>

        <div className="mt-5 flex gap-2">
          <Button variant="secondary" onClick={onCancel} className="flex-1" disabled={loading}>
            Cancel
          </Button>
          <Button variant="danger" onClick={onConfirm} loading={loading} className="flex-1">
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
