import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { notifications } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Bell } from "lucide-react";

export default function NotificationsPage() {
  return (
    <PageShell title="Notifications">
      <div className="mx-auto max-w-2xl space-y-3">
        {notifications.map((n) => (
          <Card
            key={n.id}
            className={cn("flex items-start gap-3", !n.read && "border-accent/30")}
          >
            <span
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                n.read ? "bg-white/5 text-muted" : "bg-accent/15 text-accent"
              )}
            >
              <Bell className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm">{n.text}</p>
              <p className="mt-1 text-xs text-muted">{n.time}</p>
            </div>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
