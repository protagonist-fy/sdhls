"use client";

import { useEffect, useState } from "react";
import { Mail, ShieldCheck, Activity, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/admin/stat-card";
import { CreateMailboxPanel } from "@/components/admin/create-mailbox-panel";
import { ActivityFeed } from "@/components/admin/activity-feed";
import { ActivitySparkline } from "@/components/admin/activity-sparkline";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/components/ui/toast";
import { api } from "@/lib/api-client";
import type { Mailbox } from "@/types";

function StaggerIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div className="animate-fade-up" style={{ animationDelay: `${delay}ms`, animationFillMode: "backwards" }}>
      {children}
    </div>
  );
}

export default function AdminOverviewPage() {
  const { push } = useToast();
  const [mailboxes, setMailboxes] = useState<Mailbox[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.admin
      .listMailboxes()
      .then(({ mailboxes }) => setMailboxes(mailboxes))
      .catch(() =>
        push({ tone: "error", title: "Couldn't load mailboxes", description: "Try refreshing." }),
      )
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeCount = mailboxes.filter((m) => m.active).length;

  return (
    <div className="space-y-8">
      <StaggerIn>
        <div>
          <h1 className="text-xl font-semibold text-text">Overview</h1>
          <p className="mt-1 text-[13px] text-text-muted">
            Provision and monitor mailboxes on @unknownaged.xyz.
          </p>
        </div>
      </StaggerIn>

      <StaggerIn delay={60}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <StatCard label="Total mailboxes" value={mailboxes.length} icon={Mail} tone="accent" />
          <StatCard label="Active" value={activeCount} icon={Activity} />
          <StatCard label="Domain" value="unknownaged.xyz" icon={ShieldCheck} />
        </div>
      </StaggerIn>

      <StaggerIn delay={120}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Provisioning activity</CardTitle>
                <CardDescription className="mt-1">
                  Mailbox creation across this admin session.
                </CardDescription>
              </div>
              <span className="flex items-center gap-1.5 text-[11.5px] text-text-faint">
                <TrendingUp className="size-3.5" />
                {mailboxes.length} total
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <ActivitySparkline mailboxes={mailboxes} />
          </CardContent>
        </Card>
      </StaggerIn>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[380px_1fr]">
        <StaggerIn delay={180}>
          <CreateMailboxPanel
            onCreated={(created) => setMailboxes((prev) => [...created, ...prev])}
          />
        </StaggerIn>
        <StaggerIn delay={240}>
          <ActivityFeed mailboxes={mailboxes} />
        </StaggerIn>
      </div>

      {loading && (
        <p className="text-center text-[12px] text-text-faint">Loading mailbox data…</p>
      )}
    </div>
  );
}
