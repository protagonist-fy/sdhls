import type { Mailbox } from "@/types";
import { MAIL_DOMAIN } from "@/lib/config";

// In-memory only — resets on server restart. This exists purely so the
// admin UI is fully clickable/demoable before /api/admin/mailbox/* is
// wired to the real Fastify + Mailcow backend. Swap calls in the route
// handlers for backendFetch(...) once ready; nothing in the React layer
// needs to change.
const store: Mailbox[] = [];

function randomString(length: number, charset: string) {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += charset[Math.floor(Math.random() * charset.length)];
  }
  return out;
}

export function generateMailbox(): Mailbox {
  const local = randomString(10, "abcdefghijklmnopqrstuvwxyz0123456789");
  const password = randomString(20, "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%");
  const mailbox: Mailbox = {
    id: crypto.randomUUID(),
    email: `${local}@${MAIL_DOMAIN}`,
    password,
    quotaMb: 2048,
    active: true,
    createdAt: new Date().toISOString(),
  };
  store.unshift(mailbox);
  return mailbox;
}

export function listMailboxes(): Mailbox[] {
  // Strip passwords — only ever returned once, at creation time.
  return store.map((mb) => ({ ...mb, password: undefined }));
}
