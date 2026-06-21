# Backend contract — Hollow frontend ↔ Fastify backend

The frontend is fully functional right now against an **in-memory mock**
(see `lib/mock-store.ts` and `lib/mock-session.ts`) so you can click through
every flow before the real backend exists. Every Next.js route handler under
`app/api/*` already tries `BACKEND_URL` first and only falls back to the mock
if that request throws or the connection fails — so wiring up real endpoints
is a drop-in replacement, no frontend changes required.

Set `BACKEND_URL` in `.env.local` once your Fastify server is reachable.

---

## 1. Auth — `POST /api/auth/login`

Validates mailbox credentials directly against Mailcow (IMAP login or the
Mailcow admin API's "check credentials" behavior — whichever you already use
internally) and starts a session.

**Request**
```json
{ "email": "name@unknownaged.xyz", "password": "..." }
```

**Response — 200**
```json
{ "user": { "email": "name@unknownaged.xyz", "mailboxId": "uuid" } }
```
Must also set a `Set-Cookie` header with an httpOnly, signed session token.
The Next.js layer forwards this cookie back to the browser as-is.

**Response — 401** `{ "error": "unauthorized", "message": "Wrong email or password." }`

Reject any email outside `@unknownaged.xyz` before hitting Mailcow at all.

---

## 2. Auth — `POST /api/auth/logout`

Invalidates the session server-side. `{ "ok": true }`.

---

## 3. API key — one per mailbox, no device lock

Replaces the old device-locked `/api/key/create`. New model: **exactly one
active key per mailbox**, full value shown once.

### `GET /api/key` (session required)
Returns the caller's own key, masked, or `null` if none exists yet.
```json
{ "key": { "id": "uuid", "maskedKey": "mk_live_88E••••••••46SB", "mailbox": "name@unknownaged.xyz", "createdAt": "...", "lastUsedAt": "... | null" } }
```
Never include the full `key` field here — only at creation/rotation time.

### `POST /api/key` (session required)
Creates a key for `session.email` **only if one doesn't already exist**.
- 200 with full `key` field included once: `{ "key": { ...full record incl. "key": "mk_live_..." } }`
- 409 if a key already exists: `{ "error": "conflict", "message": "..." }`

Key format suggestion: `mk_live_` + 40 random alphanumeric chars (matches
what the frontend mock already generates — keep this if convenient, or pick
your own; the frontend doesn't parse the format).

### `POST /api/key/revoke` (session required)
Invalidates the current key immediately and issues a new one in the same
call (revoke + rotate, single step — matches the dashboard's one button).
Returns the same shape as create, with the full key included once.

All three routes must resolve the mailbox from the **session**, never from a
request body or query param — a logged-in mailbox can only ever see/create/
revoke its own key.

---

## 4. Admin — mailbox provisioning

Admin auth is a hardcoded secret for now (`ADMIN_SECRET` env var), checked
entirely in the Next.js layer (`app/api/admin/login/route.ts`). The Fastify
backend doesn't need to know about it yet — but you may want to add a
shared-secret header check of your own later as defense in depth, since
these endpoints create real Mailcow mailboxes.

### `POST /api/admin/mailbox/create`
```json
{ "count": 3 }
```
Creates `count` mailboxes (1–50) on `@unknownaged.xyz` via your existing
Mailcow integration, with random local-parts and random passwords.

**Response**
```json
{
  "mailboxes": [
    { "id": "uuid", "email": "x7k2m9@unknownaged.xyz", "password": "...", "quotaMb": 2048, "active": true, "createdAt": "..." }
  ]
}
```
`password` must only ever appear in this create response — never returned
from list.

### `GET /api/admin/mailbox/list`
Returns all provisioned mailboxes, **without** the `password` field.
```json
{ "mailboxes": [ { "id": "...", "email": "...", "quotaMb": 2048, "active": true, "createdAt": "..." } ] }
```

---

## Suggested Prisma shape

```prisma
model Mailbox {
  id        String   @id @default(uuid())
  email     String   @unique
  quotaMb   Int      @default(2048)
  active    Boolean  @default(true)
  createdAt DateTime @default(now())
  apiKey    ApiKey?
}

model ApiKey {
  id          String    @id @default(uuid())
  key         String    @unique // store hashed, not plaintext, if possible
  maskedKey   String
  mailboxId   String    @unique // enforces one key per mailbox at the DB level
  mailbox     Mailbox   @relation(fields: [mailboxId], references: [id])
  createdAt   DateTime  @default(now())
  lastUsedAt  DateTime?
  revokedAt   DateTime?
}
```

The `@unique` on `mailboxId` is what actually enforces "one key per
mailbox" — the API layer's 409 check is just a friendlier error before
hitting that constraint.
