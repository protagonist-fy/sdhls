"use client";

import { Mail, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Mailbox } from "@/types";

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

export function ActivityFeed({ mailboxes }: { mailboxes: Mailbox[] }) {
  const recent = mailboxes.slice(0, 8);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity</CardTitle>
        <CardDescription>Provisioning events for this admin session.</CardDescription>
      </CardHeader>
      <CardContent>
        {recent.length === 0 ? (
          <div className="flex flex-col items-center py-10 text-center">
            <div className="flex size-9 items-center justify-center rounded-full bg-surface-raised">
              <ShieldCheck className="size-4 text-text-faint" />
            </div>
            <p className="mt-3 text-[12.5px] text-text-faint">
              Nothing provisioned yet this session.
            </p>
          </div>
        ) : (
          <ol className="relative space-y-0">
            {recent.map((mb, i) => (
              <li
                key={mb.id}
                className="animate-fade-up relative flex gap-3 pb-5 last:pb-0"
                style={{ animationDelay: `${i * 40}ms`, animationFillMode: "backwards" }}
              >
                {i < recent.length - 1 && (
                  <span className="absolute left-[13px] top-7 bottom-0 w-px bg-border" />
                )}
                <span className="relative z-10 mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-success-dim">
                  <Mail className="size-3.5 text-success" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-mono text-[12.5px] text-text">{mb.email}</p>
                  <p className="mt-0.5 text-[11.5px] text-text-faint">
                    Mailbox created · {formatTime(mb.createdAt)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
