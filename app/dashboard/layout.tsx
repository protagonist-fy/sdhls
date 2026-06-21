import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { SESSION_COOKIE } from "@/lib/config";
import { getMockSession } from "@/lib/mock-session";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  // NOTE: once the real backend session is wired up, replace this check with
  // a call to the backend (e.g. GET /api/auth/me) instead of the mock store.
  const session = getMockSession(token);
  if (!token || !session) {
    redirect("/login");
  }

  return (
    <div className="min-h-dvh bg-bg">
      <DashboardNav email={session.email} />
      <main className="mx-auto max-w-4xl px-5 py-8 lg:px-8 lg:py-12">{children}</main>
    </div>
  );
}
