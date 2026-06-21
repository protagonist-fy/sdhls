/**
 * Server-only config. Never import this from a "use client" file.
 */
export const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:3001";

// TEMPORARY: hardcoded admin secret gate, per current requirements.
// Move this to the Fastify backend (env var + hashed comparison) before
// going to production — see BACKEND_CONTRACT.md.
export const ADMIN_SECRET = process.env.ADMIN_SECRET ?? "change-me-now";

export const SESSION_COOKIE = "hollow_session";
export const ADMIN_COOKIE = "hollow_admin";

export const MAIL_DOMAIN = "unknownaged.xyz";
