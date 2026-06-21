import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { backendFetch, requireAdmin } from "@/lib/server-auth";
import { generateMailbox } from "@/lib/mock-store";

const MAX_BATCH = 50;

export async function POST(req: NextRequest) {
  const isAdmin = await requireAdmin();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "unauthorized", message: "Admin session required." },
      { status: 401 },
    );
  }

  const body = await req.json().catch(() => null);
  const count = Number(body?.count ?? 1);

  if (!Number.isInteger(count) || count < 1 || count > MAX_BATCH) {
    return NextResponse.json(
      {
        error: "bad_request",
        message: `Provide a count between 1 and ${MAX_BATCH}.`,
      },
      { status: 400 },
    );
  }

  try {
    const res = await backendFetch("/api/admin/mailbox/create", {
      method: "POST",
      body: JSON.stringify({ count }),
    });
    if (res.ok) {
      const data = await res.json();
      return NextResponse.json(data);
    }
    throw new Error(`backend responded ${res.status}`);
  } catch {
    // Backend not reachable yet — serve mock data so the UI remains usable
    // during frontend development. Remove this fallback once BACKEND_URL
    // is live in every environment.
    const mailboxes = Array.from({ length: count }, () => generateMailbox());
    return NextResponse.json({ mailboxes, mock: true });
  }
}
