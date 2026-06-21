import { cookies } from "next/headers";
import { SESSION_COOKIE } from "@/lib/config";
import { getMockSession } from "@/lib/mock-session";
import { ApiKeyPanel } from "@/components/dashboard/api-key-panel";
import { MailboxInfoCard } from "@/components/dashboard/mailbox-info-card";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const session = getMockSession(token);
  const email = session?.email ?? "";

  return (
    <div className="animate-fade-in space-y-8">
      <div>
        <h1 className="text-xl font-semibold text-text">Dashboard</h1>
        <p className="mt-1 text-[13px] text-text-muted">
          Manage API access for your mailbox.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="animate-fade-up" style={{ animationDelay: "60ms", animationFillMode: "backwards" }}>
          <ApiKeyPanel email={email} />
        </div>
        <div className="animate-fade-up" style={{ animationDelay: "140ms", animationFillMode: "backwards" }}>
          <MailboxInfoCard email={email} />
        </div>
      </div>
    </div>
  );
}
