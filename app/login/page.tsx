"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { api, ApiRequestError } from "@/lib/api-client";

export default function LoginPage() {
  const router = useRouter();
  const { push } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const shakeRef = useRef<HTMLFormElement>(null);

  function triggerShake() {
    const el = shakeRef.current;
    if (!el) return;
    el.classList.remove("animate-shake");
    void el.offsetWidth;
    el.classList.add("animate-shake");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await api.auth.login(email.trim(), password);
      push({ tone: "success", title: "Signed in", description: "Welcome back." });
      router.push("/dashboard");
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

      <div className="animate-fade-up relative w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <Link href="/" className="mb-4 flex size-11 items-center justify-center rounded-xl border border-border-strong bg-surface-raised">
            <Mail className="size-5 text-accent-hover" />
          </Link>
          <h1 className="text-lg font-semibold text-text">Sign in to your mailbox</h1>
          <p className="mt-1.5 text-[13px] text-text-muted">
            Use the address and password your admin gave you.
          </p>
        </div>

        <form
          ref={shakeRef}
          onSubmit={handleSubmit}
          className={`space-y-4 rounded-xl border bg-surface p-5 shadow-xl shadow-black/20 transition-colors ${
            error ? "border-danger/40" : "border-border"
          }`}
        >
          <div>
            <Label htmlFor="email">Mailbox address</Label>
            <Input
              id="email"
              type="email"
              autoFocus
              autoComplete="username"
              placeholder="you@unknownaged.xyz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 font-mono"
            />
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-text-faint" />
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          {error && (
            <p className="text-[12.5px] text-danger" role="alert">
              {error}
            </p>
          )}

          <Button type="submit" loading={loading} className="w-full" size="md">
            Sign in
            <ArrowRight className="size-3.5" />
          </Button>
        </form>

        <p className="mt-6 text-center text-[12.5px] text-text-faint">
          Mailboxes are provisioned by an admin — there&apos;s no self-signup.
          <br />
          Need access?{" "}
          <Link href="/" className="text-text-muted underline-offset-4 hover:text-text hover:underline">
            Learn more
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
