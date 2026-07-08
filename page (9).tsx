import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { fanClubs } from "@/lib/mock-data";
import { Users } from "lucide-react";

export default function FanClubsPage() {
  return (
    <PageShell title="Fan Clubs">
      <p className="mb-5 max-w-2xl text-sm text-muted">
        Join a club to swap banter, predictions and quiz challenges with fans
        who support the same team.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fanClubs.map((c) => (
          <Card key={c.id} className="flex flex-col justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-2/15 text-[#c4b5fd]">
                <Users className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">{c.name}</p>
                <p className="text-xs text-muted">{c.club} · {c.members.toLocaleString()} members</p>
              </div>
            </div>
            <Button size="sm" variant="outline" className="mt-4 w-full">
              Join club
            </Button>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
