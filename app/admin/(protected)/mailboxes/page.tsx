"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { MailboxList } from "@/components/admin/mailbox-list";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { api } from "@/lib/api-client";
import type { Mailbox } from "@/types";

export default function MailboxesPage() {
  const { push } = useToast();
  const [mailboxes, setMailboxes] = useState<Mailbox[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    api.admin
      .listMailboxes()
      .then(({ mailboxes }) => setMailboxes(mailboxes))
      .catch(() =>
        push({ tone: "error", title: "Couldn't load mailboxes", description: "Try refreshing." }),
      )
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return mailboxes;
    return mailboxes.filter((m) => m.email.toLowerCase().includes(query.toLowerCase()));
  }, [mailboxes, query]);

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-text">Mailboxes</h1>
          <p className="mt-1 text-[13px] text-text-muted">
            {mailboxes.length} mailbox{mailboxes.length === 1 ? "" : "es"} on @unknownaged.xyz
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-text-faint" />
          <Input
            placeholder="Search mailboxes…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {filtered.length === 0 && !loading && mailboxes.length > 0 ? (
        <div className="animate-fade-in flex flex-col items-center justify-center rounded-xl border border-dashed border-border-strong py-14 text-center">
          <p className="text-[13px] font-medium text-text-muted">No matches for &ldquo;{query}&rdquo;</p>
          <button
            onClick={() => setQuery("")}
            className="mt-2 text-[12.5px] text-accent-hover hover:underline"
          >
            Clear search
          </button>
        </div>
      ) : (
        <MailboxList mailboxes={filtered} loading={loading} />
      )}
    </div>
  );
}
