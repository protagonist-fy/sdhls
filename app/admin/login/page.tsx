"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, ArrowRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { api, ApiRequestError } from "@/lib/api-client";

export default function AdminLoginPage() {
  const router = useRouter();
  const { push } = useToast();
  const [secret, setSecret] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const shakeRef = useRef<HTMLDivElement>(null);

  function triggerShake() {
    const el = shakeRef.current;
    if (!el) return;
    el.classList.remove("animate-shake");
    // Force a reflow so the browser registers the class removal before
    // we re-add it — otherwise React batches both and the animation
    // never restarts. This does NOT remount or unmount anything, so the
    // input and its focus/value are completely undisturbed.
    void el.offsetWidth;
    el.classList.add("animate-shake");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await api.admin.login(secret);
      push({ tone: "success", title: "Welcome back", description: "Admin session unlocked." });
      router.push("/admin");
      router.refresh();
    } catch (err) {
      const message = err instanceof ApiRequestError ? err.message : "Something went wrong.";
      setError(message);
      triggerShake();
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-bg px-4">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.15] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,black,transparent)]" />
      <div className="animate-float-slow pointer-events-none absolute left-1/2 top-1/3 size-72 -translate-x-1/2 rounded-full bg-accent/10 blur-[100px]" />

      <div className="animate-fade-up relative w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="relative mb-4 flex size-11 items-center justify-center">
            <span className="absolute inset-0 animate-glow-pulse rounded-xl bg-accent/20 blur-md" />
            <div className="relative flex size-11 items-center justify-center rounded-xl border border-border-strong bg-surface-raised">
              <ShieldCheck className="size-5 text-accent-hover" />
            </div>
          </div>
          <h1 className="text-lg font-semibold text-text">Admin access</h1>
          <p className="mt-1.5 text-[13px] text-text-muted">
            Restricted to infrastructure operators. Enter the admin secret to continue.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className={`rounded-xl border bg-surface p-5 shadow-xl shadow-black/20 transition-colors ${
            error ? "border-danger/40" : "border-border"
          }`}
        >
          <div ref={shakeRef}>
            <Label htmlFor="secret">Admin secret</Label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-text-faint" />
              <Input
                id="secret"
                type="password"
                autoFocus
                autoComplete="off"
                placeholder="••••••••••••••••"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                className="pl-9 font-mono tracking-wide"
              />
            </div>

            {error && (
              <p className="mt-2.5 text-[12.5px] text-danger" role="alert">
                {error}
              </p>
            )}
          </div>

          <Button type="submit" loading={loading} className="mt-4 w-full" size="md">
            Unlock admin panel
            <ArrowRight className="size-3.5" />
          </Button>
        </form>

        <p className="mt-6 text-center text-[12.5px] text-text-faint">
          Not an operator? Head back to{" "}
          <a href="/login" className="text-text-muted underline-offset-4 hover:text-text hover:underline">
            mailbox sign in
          </a>
          .
        </p>
      </div>
    </main>
  );
}
