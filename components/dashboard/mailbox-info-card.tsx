import { ShieldCheck, Mail, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function MailboxInfoCard({ email }: { email: string }) {
  const rows = [
    { icon: Mail, label: "Mailbox", value: email },
    { icon: Globe, label: "Domain", value: "unknownaged.xyz" },
    { icon: ShieldCheck, label: "Key scope", value: "This mailbox only" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Account</CardTitle>
        <CardDescription>How this mailbox is secured and scoped.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 text-[13px]">
            <span className="flex items-center gap-2 text-text-muted">
              <row.icon className="size-3.5 text-text-faint" />
              {row.label}
            </span>
            <span className="truncate font-mono text-text">{row.value}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
