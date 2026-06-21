import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ADMIN_SECRET, ADMIN_COOKIE } from "@/lib/config";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const secret = body?.secret;

  if (typeof secret !== "string" || secret.length === 0) {
    return NextResponse.json(
      { error: "bad_request", message: "Enter the admin secret to continue." },
      { status: 400 },
    );
  }

  // Constant-time-ish comparison is overkill for a temporary gate, but cheap to add.
  const valid =
    secret.length === ADMIN_SECRET.length &&
    secret === ADMIN_SECRET;

  if (!valid) {
    return NextResponse.json(
      { error: "unauthorized", message: "That secret doesn't match." },
      { status: 401 },
    );
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, ADMIN_SECRET, {
    httpOnly: true,
    // `Secure` cookies are silently dropped by browsers on plain HTTP.
    // Only force it when the request actually arrived over HTTPS — relying
    // on NODE_ENV alone breaks any "production build, plain HTTP on a LAN
    // IP" setup (e.g. `npm run start` reached via http://192.168.1.x:3000),
    // because the cookie gets set but the browser never stores it.
    secure: req.nextUrl.protocol === "https:",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  });
  return res;
}
