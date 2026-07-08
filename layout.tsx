import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { currentUser, achievements } from "@/lib/mock-data";
import { Award } from "lucide-react";

export default function ProfilePage() {
  const unlocked = achievements.filter((a) => a.unlocked);

  return (
    <PageShell title="Profile">
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-2/20 text-xl font-bold text-[#c4b5fd]">
              {currentUser.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <h2 className="text-lg font-bold">{currentUser.name}</h2>
              <p className="text-sm text-muted">{currentUser.teamName}</p>
              <Badge tone="accent" className="mt-2">{currentUser.tier} tier</Badge>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Stat label="Division" value={currentUser.division} />
            <Stat label="Rank" value={`#${currentUser.divisionRank}`} />
            <Stat label="Arena Points" value={currentUser.arenaPoints.toLocaleString()} />
            <Stat label="Achievements" value={`${unlocked.length}/${achievements.length}`} />
          </div>

          <div className="mt-6">
            <Button variant="outline" size="sm">Edit profile</Button>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent achievements</CardTitle>
          </CardHeader>
          <div className="space-y-3">
            {unlocked.slice(0, 4).map((a) => (
              <div key={a.id} className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
                  <Award className="h-4 w-4" />
                </span>
                <p className="text-sm font-medium">{a.name}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border/60 p-3">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 text-sm font-bold">{value}</p>
    </div>
  );
}
