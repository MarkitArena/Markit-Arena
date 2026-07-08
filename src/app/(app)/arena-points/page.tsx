import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { RankedList } from "@/components/ui/ranked-list";
import { arenaRankings, currentUser } from "@/lib/mock-data";

const breakdown = [
  { source: "Fantasy standings", points: 6400 },
  { source: "Predictions", points: 3200 },
  { source: "Quiz Arena", points: 1800 },
  { source: "Guess The Player", points: 500 },
  { source: "Achievements", points: 200 },
];

export default function ArenaPointsPage() {
  return (
    <PageShell title="Arena Points">
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Your points breakdown</CardTitle>
          </CardHeader>
          <div className="mb-4 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-accent">
              {currentUser.arenaPoints.toLocaleString()}
            </span>
            <span className="text-sm text-muted">total Arena Points · {currentUser.tier} tier</span>
          </div>
          <div className="space-y-3">
            {breakdown.map((b) => {
              const pct = Math.round((b.points / currentUser.arenaPoints) * 100);
              return (
                <div key={b.source}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground">{b.source}</span>
                    <span className="text-muted">{b.points.toLocaleString()} pts</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                    <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Arena rankings</CardTitle>
          </CardHeader>
          <RankedList data={arenaRankings} valueKey="arenaPoints" />
        </Card>
      </div>
    </PageShell>
  );
}
