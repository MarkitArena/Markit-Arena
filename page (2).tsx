import { announcements } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";

export function Announcements() {
  return (
    <div className="space-y-3">
      {announcements.map((a) => (
        <div
          key={a.id}
          className="rounded-xl border border-border/60 p-3 hover:border-border"
        >
          <div className="flex items-center justify-between gap-2">
            <Badge tone="violet">{a.tag}</Badge>
            <span className="text-xs text-muted">{a.date}</span>
          </div>
          <p className="mt-2 text-sm font-semibold">{a.title}</p>
          <p className="mt-1 text-sm text-muted">{a.body}</p>
        </div>
      ))}
    </div>
  );
}
