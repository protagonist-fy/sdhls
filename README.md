# Hollow — frontend for the unknownaged.xyz mail platform

Next.js 16 (App Router) + TypeScript + Tailwind v4 dashboard for a private
Mailcow-backed email platform. Fully clickable right now against an
in-memory mock backend — see `BACKEND_CONTRACT.md` for what to build in
Fastify to replace it.

## Quick start

```bash
npm install
cp .env.local.example .env.local   # edit ADMIN_SECRET, BACKEND_URL
npm run dev
```

- Marketing site: `/`
- User login: `/login` — any `@unknownaged.xyz` address + any password works
  against the mock (real Mailcow validation happens once `BACKEND_URL` is live)
- Admin gate: `/admin/login` — secret is `change-me-now` by default, set
  `ADMIN_SECRET` in `.env.local` to change it
- Admin dashboard: `/admin`

## Folder structure

```
app/
  page.tsx                    Landing page
  login/page.tsx              User login (mailbox email + password)
  dashboard/
    layout.tsx                 Session guard + top nav
    page.tsx                   API key panel + account info
  admin/
    login/page.tsx              Public — secret key gate
    (protected)/
      layout.tsx                 Admin session guard + sidebar
      page.tsx                   Overview: stats, create panel, recent list
      mailboxes/page.tsx         Full mailbox list + search
  api/                         Route handlers — proxy to Fastify, mock fallback
    auth/login, auth/logout
    key/, key/revoke
    admin/login, admin/mailbox/create, admin/mailbox/list

components/
  ui/            Button, Card, Input, Badge, Toast, ConfirmDialog — shared primitives
  admin/         Sidebar, create-mailbox panel, credential reveal card, mailbox list, stat card
  dashboard/     Nav, API key panel, key reveal card, account info card
  marketing/     Landing page sections

lib/
  api-client.ts       Typed fetch wrapper used by all client components
  config.ts           Env vars, cookie names, domain constant
  server-auth.ts       requireAdmin() + backendFetch() helper
  mock-store.ts         In-memory mailbox mock (admin side)
  mock-session.ts       In-memory session + API key mock (user side)
  utils.ts             cn() class merge helper

types/index.ts    Shared TS interfaces (Mailbox, ApiKeyRecord, SessionUser)
```

## How the mock fallback works

Every route handler under `app/api/*` tries `fetch(BACKEND_URL + ...)` first.
If that throws (backend not running / unreachable), it falls back to
`lib/mock-store.ts` / `lib/mock-session.ts`, which simulate the same
responses in memory. This means:

- The UI is fully demoable today, with no backend running.
- Once `BACKEND_URL` points to a live Fastify server implementing the routes
  in `BACKEND_CONTRACT.md`, real data takes over automatically — no frontend
  code changes needed.
- Mock state resets on every server restart (it's not a database).

## Design system

- Palette: near-black `#09090B` base, indigo `#6366F1` accent, amber
  `#F59E0B` reserved exclusively for one-time secret reveals (new mailbox
  password, new API key) — so "amber" reliably means "copy this now."
- Type: Geist Sans for UI chrome, Geist Mono for every email address, key,
  and password.
- All credentials (mailbox passwords, API keys) are shown in full exactly
  once, immediately after creation/rotation, then only ever referenced in
  masked form afterward.

## Known temporary decisions

- Admin auth is a single hardcoded secret compared in the Next.js layer
  (`ADMIN_SECRET` env var). Fine for now per requirements; move to the
  backend with hashing before this is reachable outside your own network.
- Session/API-key state lives in an in-memory `Map` until the real backend
  is wired up — restart-safe persistence comes from Postgres once
  `BACKEND_URL` is set.
