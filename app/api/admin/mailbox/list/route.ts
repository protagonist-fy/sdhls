import { NextResponse } from "next/server";
import { backendFetch, requireAdmin } from "@/lib/server-auth";
import { listMailboxes } from "@/lib/mock-store";

export async function GET() {
  const isAdmin = await requireAdmin();
  if (!isAdmin) {
    return NextResponse.json(
      { error: "unauthorized", message: "Admin session required." },
      { status: 401 },
    );
  }

  try {
    const res = await backendFetch("/api/admin/mailbox/list", { method: "GET" });
    if (res.ok) {
      const data = await res.json();
      return NextResponse.json(data);
    }
    throw new Error(`backend responded ${res.status}`);
  } catch {
    return NextResponse.json({ mailboxes: listMailboxes(), mock: true });
  }
}
