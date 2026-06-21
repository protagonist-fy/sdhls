export interface Mailbox {
  id: string;
  email: string;
  /** Only ever present in the API response immediately after creation. */
  password?: string;
  quotaMb: number;
  active: boolean;
  createdAt: string;
}

export interface ApiKeyRecord {
  id: string;
  /** Masked form e.g. mk_live_4f2a••••••••91cd — safe to keep in client state. */
  maskedKey: string;
  /** Full key — only ever present once, immediately after creation/rotation. */
  key?: string;
  mailbox: string;
  createdAt: string;
  lastUsedAt: string | null;
}

export interface SessionUser {
  email: string;
  mailboxId: string;
}

export interface ApiError {
  error: string;
  message: string;
}

export type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };
