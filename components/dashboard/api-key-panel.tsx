"use client";

import { useEffect, useState } from "react";
import { KeyRound, RefreshCcw, Clock, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useToast } from "@/components/ui/toast";
import { api, ApiRequestError } from "@/lib/api-client";
import type { ApiKeyRecord } from "@/types";
import { ApiKeyRevealCard } from "@/components/dashboard/api-key-reveal-card";

function formatRelative(iso: string | null) {
  if (!iso) return "Never used";
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return new Date(iso).toLocaleDateString();
}

function KeyOrb({ state }: { state: "loading" | "empty" | "active" }) {
  return (
    <div className="relative flex size-12 shrink-0 items-center justify-center">
      {state === "active" && (
        <>
          <span className="absolute inset-0 animate-glow-pulse rounded-full bg-accent/30 blur-md" />
          <span className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-accent/30" />
        </>
      )}
      <div
        className={`relative flex size-9 items-center justify-center rounded-full border transition-colors duration-500 ${
          state === "active"
            ? "border-accent/50 bg-accent-dim/40"
            : "border-border-strong bg-surface-raised"
        }`}
      >
        <KeyRound
          className={`size-4 transition-colors duration-500 ${
            state === "active" ? "text-accent-hover" : "text-text-faint"
          }`}
        />
      </div>
    </div>
  );
}

export function ApiKeyPanel({ email }: { email: string }) {
  const { push } = useToast();
  const [keyRecord, setKeyRecord] = useState<ApiKeyRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [revealedKey, setRevealedKey] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [justRotated, setJustRotated] = useState(false);

  useEffect(() => {
    api.key
      .get()
      .then(({ key }) => setKeyRecord(key))
      .catch(() =>
        push({ tone: "error", title: "Couldn't load API key", description: "Try refreshing." }),
      )
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleCreate() {
    setActionLoading(true);
    try {
      const { key } = await api.key.create();
      setKeyRecord(key);
      setRevealedKey(key.key ?? null);
      push({ tone: "success", title: "API key created", description: "Scoped to this mailbox only." });
    } catch (err) {
      const message = err instanceof ApiRequestError ? err.message : "Couldn't create key.";
      push({ tone: "error", title: "Creation failed", description: message });
    } finally {
      setActionLoading(false);
    }
  }

  async function handleRevoke() {
    setActionLoading(true);
    try {
      const { key } = await api.key.revoke();
      setKeyRecord(key);
      setRevealedKey(key.key ?? null);
      setConfirmOpen(false);
      setJustRotated(true);
      setTimeout(() => setJustRotated(false), 700);
      push({
        tone: "success",
        title: "Key revoked & rotated",
        description: "The old key stopped working immediately.",
      });
    } catch (err) {
      const message = err instanceof ApiRequestError ? err.message : "Couldn't revoke key.";
      push({ tone: "error", title: "Revoke failed", description: message });
    } finally {
      setActionLoading(false);
    }
  }

  const state = loading ? "loading" : keyRecord ? "active" : "empty";

  return (
    <Card className="relative overflow-hidden">
      {state === "active" && (
        <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-accent/10 blur-3xl" />
      )}
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>API key</CardTitle>
          {keyRecord && (
            <Badge tone="success" className="animate-fade-in">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-success" />
              </span>
              Active
            </Badge>
          )}
        </div>
        <CardDescription>
          One key per mailbox. It authenticates as <span className="font-mono text-text">{email}</span>{" "}
          only — never any other inbox.
        </CardDescription>
      </CardHeader>

      <CardContent className="relative space-y-4">
        {loading ? (
          <div className="flex items-center gap-3 rounded-lg border border-border-strong bg-surface-raised px-3.5 py-3">
            <KeyOrb state="loading" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-2/3 animate-pulse rounded bg-border-strong" />
              <div className="h-2.5 w-1/3 animate-pulse rounded bg-border-strong" />
            </div>
          </div>
        ) : revealedKey ? (
          <ApiKeyRevealCard apiKey={revealedKey} onDismiss={() => setRevealedKey(null)} />
        ) : keyRecord ? (
          <>
            <div
              className={`animate-fade-up flex items-center justify-between gap-3 rounded-lg border border-border-strong bg-surface-raised px-3.5 py-3 transition-colors duration-700 ${
                justRotated ? "animate-flash" : ""
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <KeyOrb state="active" />
                <div className="min-w-0">
                  <span className="block truncate font-mono text-[13px] text-text">
                    {keyRecord.maskedKey}
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-text-faint">
                    <Clock className="size-3 text-text-faint" />
                    Last used: {formatRelative(keyRecord.lastUsedAt)}
                  </span>
                </div>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={() => setConfirmOpen(true)}
              className="w-full"
              size="sm"
            >
              <RefreshCcw className="size-3.5" />
              Revoke & generate new key
            </Button>
          </>
        ) : (
          <div className="animate-fade-up flex flex-col items-center rounded-xl border border-dashed border-border-strong py-10 text-center">
            <KeyOrb state="empty" />
            <p className="mt-3 text-[13px] font-medium text-text-muted">No API key yet</p>
            <p className="mt-1 max-w-[26ch] text-[12.5px] text-text-faint">
              Generate one to authenticate API requests as this mailbox.
            </p>
            <Button onClick={handleCreate} loading={actionLoading} size="sm" className="mt-4">
              <Sparkles className="size-3.5" />
              Generate API key
            </Button>
          </div>
        )}
      </CardContent>

      <ConfirmDialog
        open={confirmOpen}
        title="Revoke this API key?"
        description="The current key stops working immediately. Anything using it will start failing until you update it with the new key."
        confirmLabel="Revoke & rotate"
        loading={actionLoading}
        onConfirm={handleRevoke}
        onCancel={() => setConfirmOpen(false)}
      />
    </Card>
  );
}
