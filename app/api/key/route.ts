import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { backendFetch } from "@/lib/server-auth";
import { SESSION_COOKIE } from "@/lib/config";
import { generateApiKey, getApiKey, getMockSession } from "@/lib/mock-session";

async function getSessionEmail() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const session = getMockSession(token);
  return { token, email: session?.email ?? null };
}

export async function GET() {
  const { token, email } = await getSessionEmail();
  if (!token) {
    return NextResponse.json(
      { error: "unauthorized", message: "Sign in to view your API key." },
      { status: 401 },
    );
  }

  try {
    const res = await backendFetch("/api/key", {
      headers: { cookie: `${SESSION_COOKIE}=${token}` },
    });
    if (res.ok) return NextResponse.json(await res.json());
    throw new Error(`backend responded ${res.status}`);
  } catch {
    return NextResponse.json({ key: email ? getApiKey(email) : null, mock: true });
  }
}

export async function POST() {
  const { token, email } = await getSessionEmail();
  if (!token || !email) {
    return NextResponse.json(
      { error: "unauthorized", message: "Sign in to create an API key." },
      { status: 401 },
    );
  }

  try {
    const res = await backendFetch("/api/key", {
      method: "POST",
      headers: { cookie: `${SESSION_COOKIE}=${token}` },
    });
    if (res.ok) return NextResponse.json(await res.json());
    if (res.status === 409) {
      return NextResponse.json(
        {
          error: "conflict",
          message: "You already have an active key. Revoke it first to generate a new one.",
        },
        { status: 409 },
      );
    }
    throw new Error(`backend responded ${res.status}`);
  } catch {
    const existing = getApiKey(email);
    if (existing) {
      return NextResponse.json(
        {
          error: "conflict",
          message: "You already have an active key. Revoke it first to generate a new one.",
        },
        { status: 409 },
      );
    }
    return NextResponse.json({ key: generateApiKey(email), mock: true });
  }
}
