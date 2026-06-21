import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/server-auth";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const isAdmin = await requireAdmin();
  if (!isAdmin) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-dvh bg-bg">
      <AdminSidebar />
      <div className="flex-1 lg:pl-64">
        <main className="mx-auto max-w-6xl px-5 py-8 lg:px-10 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
