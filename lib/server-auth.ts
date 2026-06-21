import { cookies } from "next/headers";
import { ADMIN_COOKIE, ADMIN_SECRET, BACKEND_URL } from "@/lib/config";

export async function requireAdmin() {
  const cookieStore = await cookies();
  const value = cookieStore.get(ADMIN_COOKIE)?.value;
  return value === ADMIN_SECRET;
}

/**
 * Wraps a backend fetch. If BACKEND_URL is unreachable (e.g. during frontend-only
 * development), the caller can fall back to mock data instead of hard-failing.
 */
export async function backendFetch(path: string, init?: RequestInit) {
  return fetch(`${BACKEND_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });
}
