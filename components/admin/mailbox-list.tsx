"use client";

import { useEffect, useState } from "react";
import { Mail, Inbox } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Mailbox } from "@/types";

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function isRecent(iso: string) {
  return Date.now() - new Date(iso).getTime() < 60_000;
}

export function MailboxList({ mailboxes, loading }: { mailboxes: Mailbox[]; loading: boolean }) {
  // Forces a re-render every few seconds so the "New" badge expires on its own.
  const [, forceTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => forceTick((t) => t + 1), 5000);
    return () => clearInterval(id);
  }, []);

  if (loading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-12 animate-pulse rounded-lg bg-surface-raised"
            style={{ animationDelay: `${i * 80}ms` }}
          />
        ))}
      </div>
    );
  }

  if (mailboxes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border-strong py-14 text-center">
        <div className="flex size-10 items-center justify-center rounded-full bg-surface-raised">
          <Inbox className="size-5 text-text-faint" />
        </div>
        <p className="mt-3 text-[13px] font-medium text-text-muted">No mailboxes yet</p>
        <p className="mt-1 max-w-xs text-[12.5px] text-text-faint">
          Mailboxes you provision will show up here with their status and creation time.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <table className="w-full text-left text-[13px]">
        <thead>
          <tr className="border-b border-border bg-surface-raised/60 text-[11.5px] uppercase tracking-wide text-text-faint">
            <th className="px-4 py-2.5 font-medium">Mailbox</th>
            <th className="hidden px-4 py-2.5 font-medium sm:table-cell">Quota</th>
            <th className="px-4 py-2.5 font-medium">Status</th>
            <th className="hidden px-4 py-2.5 font-medium md:table-cell">Created</th>
          </tr>
        </thead>
        <tbody>
          {mailboxes.map((mb, i) => (
            <tr
              key={mb.id}
              className="animate-fade-up border-b border-border transition-colors last:border-0 hover:bg-surface-raised/40"
              style={{ animationDelay: `${Math.min(i, 10) * 35}ms`, animationFillMode: "backwards" }}
            >
              <td className="px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <Mail className="size-3.5 shrink-0 text-text-faint" />
                  <span className="truncate font-mono text-text">{mb.email}</span>
                  {isRecent(mb.createdAt) && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent-dim/40 px-1.5 py-0.5 text-[10px] font-medium text-accent-hover">
                      <span className="size-1 animate-pulse rounded-full bg-accent-hover" />
                      New
                    </span>
                  )}
                </div>
              </td>
              <td className="hidden px-4 py-3 sm:table-cell">
                <div className="flex items-center gap-2">
                  <div className="h-1 w-16 overflow-hidden rounded-full bg-surface-raised">
                    <div className="h-full w-[8%] rounded-full bg-text-faint" />
                  </div>
                  <span className="text-text-muted">{(mb.quotaMb / 1024).toFixed(0)} GB</span>
                </div>
              </td>
              <td className="px-4 py-3">
                <Badge tone={mb.active ? "success" : "neutral"}>
                  {mb.active ? "Active" : "Suspended"}
                </Badge>
              </td>
              <td className="hidden px-4 py-3 text-text-muted md:table-cell">
                {formatDate(mb.createdAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
