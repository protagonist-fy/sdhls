"use client";

import { useState } from "react";
import { Plus, Minus, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { api, ApiRequestError } from "@/lib/api-client";
import type { Mailbox } from "@/types";
import { CredentialRevealCard } from "@/components/admin/credential-reveal-card";
import { ProvisioningProgress } from "@/components/admin/provisioning-progress";

export function CreateMailboxPanel({ onCreated }: { onCreated: (mailboxes: Mailbox[]) => void }) {
  const { push } = useToast();
  const [count, setCount] = useState(1);
  const [loading, setLoading] = useState(false);
  const [revealed, setRevealed] = useState<Mailbox[]>([]);
  const [visibleCount, setVisibleCount] = useState(0);

  function adjust(delta: number) {
    setCount((c) => Math.min(50, Math.max(1, c + delta)));
  }

  async function handleCreate() {
    setLoading(true);
    setRevealed([]);
    setVisibleCount(0);
    try {
      const { mailboxes } = await api.admin.createMailboxes(count);
      setRevealed(mailboxes);
      onCreated(mailboxes);
      push({
        tone: "success",
        title: count === 1 ? "Mailbox created" : `${count} mailboxes created`,
        description: "Copy the credentials below before leaving this page.",
      });
      // Stagger the reveal cards in one by one instead of dumping the whole
      // batch at once — each card gets a moment of attention.
      mailboxes.forEach((_, i) => {
        setTimeout(() => setVisibleCount((v) => v + 1), i * 160);
      });
    } catch (err) {
      const message = err instanceof ApiRequestError ? err.message : "Couldn't create mailboxes.";
      push({ tone: "error", title: "Creation failed", description: message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Provision mailboxes</CardTitle>
        <CardDescription>
          Generates random credentials on @unknownaged.xyz and creates them directly in Backend.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div>
          <p className="mb-1.5 text-[13px] font-medium text-text-muted">How many?</p>
          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-lg border border-border-strong bg-surface-raised">
              <button
                onClick={() => adjust(-1)}
                disabled={count <= 1 || loading}
                className="flex size-9 items-center justify-center text-text-muted transition-colors hover:text-text disabled:opacity-30"
                aria-label="Decrease count"
              >
                <Minus className="size-3.5" />
              </button>
              <input
                type="number"
                min={1}
                max={50}
                value={count}
                disabled={loading}
                onChange={(e) => setCount(Math.min(50, Math.max(1, Number(e.target.value) || 1)))}
                className="h-9 w-14 bg-transparent text-center font-mono text-sm text-text outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none disabled:opacity-50"
              />
              <button
                onClick={() => adjust(1)}
                disabled={count >= 50 || loading}
                className="flex size-9 items-center justify-center text-text-muted transition-colors hover:text-text disabled:opacity-30"
                aria-label="Increase count"
              >
                <Plus className="size-3.5" />
              </button>
            </div>
            <div className="flex gap-1.5">
              {[1, 5, 10].map((n) => (
                <button
                  key={n}
                  disabled={loading}
                  onClick={() => setCount(n)}
                  className={`rounded-md border px-2.5 py-1 text-[12px] transition-colors disabled:opacity-40 ${
                    count === n
                      ? "border-accent/50 bg-accent-dim/30 text-accent-hover"
                      : "border-border-strong text-text-muted hover:border-text-faint hover:text-text"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Button onClick={handleCreate} loading={loading} className="w-full" size="md">
          <Sparkles className="size-3.5" />
          {loading ? "Provisioning…" : count === 1 ? "Create mailbox" : `Create ${count} mailboxes`}
        </Button>

        <ProvisioningProgress active={loading} />

        {revealed.length > 0 && (
          <div className="space-y-3 pt-1">
            {revealed.slice(0, visibleCount).map((mb) => (
              <CredentialRevealCard
                key={mb.id}
                mailbox={mb}
                onDismiss={() => setRevealed((prev) => prev.filter((m) => m.id !== mb.id))}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
