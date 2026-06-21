import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { backendFetch } from "@/lib/server-auth";
import { SESSION_COOKIE } from "@/lib/config";
import { createMockSession, isValidMailcowAddress } from "@/lib/mock-session";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const email = String(body?.email ?? "").trim().toLowerCase();
  const password = String(body?.password ?? "");

  if (!email || !password) {
    return NextResponse.json(
      { error: "bad_request", message: "Enter your mailbox email and password." },
      { status: 400 },
    );
  }

  if (!isValidMailcowAddress(email)) {
    return NextResponse.json(
      {
        error: "bad_request",
        message: "Use the full mailbox address your admin gave you, e.g. name@unknownaged.xyz.",
      },
      { status: 400 },
    );
  }

  try {
    const res = await backendFetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      const data = await res.json();
      const setCookie = res.headers.get("set-cookie");
      const out = NextResponse.json(data);
      if (setCookie) out.headers.set("set-cookie", setCookie);
      return out;
    }
    if (res.status === 401) {
      return NextResponse.json(
        { error: "unauthorized", message: "Wrong email or password." },
        { status: 401 },
      );
    }
    throw new Error(`backend responded ${res.status}`);
  } catch {
    // Mock fallback: accept any non-empty password for a syntactically valid
    // mailbox address so the dashboard flow is demoable pre-backend.
    const token = createMockSession(email);
    const out = NextResponse.json({ user: { email, mailboxId: token }, mock: true });
    out.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      // See note in app/api/admin/login/route.ts — base this on the actual
      // request protocol, not NODE_ENV, so it also works over plain HTTP
      // on a LAN IP in production mode.
      secure: req.nextUrl.protocol === "https:",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return out;
  }
}
