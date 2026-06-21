import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { backendFetch } from "@/lib/server-auth";
import { SESSION_COOKIE } from "@/lib/config";
import { getMockSession, revokeAndRotate } from "@/lib/mock-session";

export async function POST() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const session = getMockSession(token);

  if (!token || !session) {
    return NextResponse.json(
      { error: "unauthorized", message: "Sign in to manage your API key." },
      { status: 401 },
    );
  }

  try {
    const res = await backendFetch("/api/key/revoke", {
      method: "POST",
      headers: { cookie: `${SESSION_COOKIE}=${token}` },
    });
    if (res.ok) return NextResponse.json(await res.json());
    throw new Error(`backend responded ${res.status}`);
  } catch {
    return NextResponse.json({ key: revokeAndRotate(session.email), mock: true });
  }
}
