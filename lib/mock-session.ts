import type { ApiKeyRecord } from "@/types";
import { MAIL_DOMAIN } from "@/lib/config";

interface MockSession {
  email: string;
  mailboxId: string;
}

const sessions = new Map<string, MockSession>();
const keys = new Map<string, ApiKeyRecord>(); // keyed by email

function randomToken(length = 32) {
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let out = "";
  for (let i = 0; i < length; i++) out += charset[Math.floor(Math.random() * charset.length)];
  return out;
}

export function createMockSession(email: string): string {
  const token = randomToken(40);
  sessions.set(token, { email, mailboxId: crypto.randomUUID() });
  return token;
}

export function getMockSession(token: string | undefined): MockSession | null {
  if (!token) return null;
  return sessions.get(token) ?? null;
}

export function destroyMockSession(token: string | undefined) {
  if (token) sessions.delete(token);
}

export function isValidMailcowAddress(email: string) {
  return email.toLowerCase().endsWith(`@${MAIL_DOMAIN}`);
}

function maskKey(key: string) {
  return `${key.slice(0, 11)}${"•".repeat(8)}${key.slice(-4)}`;
}

export function generateApiKey(email: string): ApiKeyRecord {
  const raw = `mk_live_${randomToken(40)}`;
  const record: ApiKeyRecord = {
    id: crypto.randomUUID(),
    key: raw,
    maskedKey: maskKey(raw),
    mailbox: email,
    createdAt: new Date().toISOString(),
    lastUsedAt: null,
  };
  keys.set(email, record);
  return record;
}

export function getApiKey(email: string): ApiKeyRecord | null {
  const record = keys.get(email);
  if (!record) return null;
  // Never leak the full key after the initial creation response.
  return { ...record, key: undefined };
}

export function revokeAndRotate(email: string): ApiKeyRecord {
  keys.delete(email);
  return generateApiKey(email);
}
