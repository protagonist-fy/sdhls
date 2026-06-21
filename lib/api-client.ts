/**
 * Central API client for the Mailcow management backend.
 *
 * All requests go through Next.js route handlers under /app/api/*, which
 * proxy to the Fastify backend (BACKEND_URL). This keeps the backend origin
 * and any service-to-service secrets off the client entirely, and lets us
 * attach the httpOnly session cookie / admin secret server-side.
 *
 * Backend contract this client assumes (see /BACKEND_CONTRACT.md for the
 * full spec to hand to the Fastify side):
 *
 *  POST   /api/auth/login          { email, password }      -> { user }            (+ sets session cookie)
 *  POST   /api/auth/logout         {}                       -> { ok: true }
 *  GET    /api/key                 (session)                -> { key: ApiKeyRecord | null }
 *  POST   /api/key                 (session)                -> { key: ApiKeyRecord }   (fails if one exists)
 *  POST   /api/key/revoke          (session)                -> { key: ApiKeyRecord }   (revoke + issue new)
 *  POST   /api/admin/login         { secret }                -> { ok: true }          (+ sets admin cookie)
 *  POST   /api/admin/mailbox/create{ count }                 -> { mailboxes: Mailbox[] }
 *  GET    /api/admin/mailbox/list  (admin session)           -> { mailboxes: Mailbox[] }
 */

import type { ApiKeyRecord, Mailbox, SessionUser } from "@/types";

class ApiRequestError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.name = "ApiRequestError";
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    credentials: "include",
    cache: "no-store",
  });

  let body: unknown = null;
  const text = await res.text();
  if (text) {
    try {
      body = JSON.parse(text);
    } catch {
      body = text;
    }
  }

  if (!res.ok) {
    const message =
      (body as { message?: string; error?: string } | null)?.message ??
      (body as { message?: string; error?: string } | null)?.error ??
      `Request failed with status ${res.status}`;
    throw new ApiRequestError(res.status, message);
  }

  return body as T;
}

export const api = {
  auth: {
    login: (email: string, password: string) =>
      request<{ user: SessionUser }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }),
    logout: () => request<{ ok: true }>("/api/auth/logout", { method: "POST" }),
  },
  key: {
    get: () => request<{ key: ApiKeyRecord | null }>("/api/key", { method: "GET" }),
    create: () => request<{ key: ApiKeyRecord }>("/api/key", { method: "POST" }),
    revoke: () => request<{ key: ApiKeyRecord }>("/api/key/revoke", { method: "POST" }),
  },
  admin: {
    login: (secret: string) =>
      request<{ ok: true }>("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({ secret }),
      }),
    createMailboxes: (count: number) =>
      request<{ mailboxes: Mailbox[] }>("/api/admin/mailbox/create", {
        method: "POST",
        body: JSON.stringify({ count }),
      }),
    listMailboxes: () =>
      request<{ mailboxes: Mailbox[] }>("/api/admin/mailbox/list", { method: "GET" }),
  },
};

export { ApiRequestError };
