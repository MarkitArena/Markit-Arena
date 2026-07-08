import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { RankedList } from "@/components/ui/ranked-list";
import { fixtures, predictionLeaderboard } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export default function PredictionsAppPage() {
  return (
    <PageShell title="Predictions">
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Gameweek 29 fixtures</CardTitle>
          </CardHeader>
          <div className="space-y-3">
            {fixtures.map((f) => (
              <div
                key={f.id}
                className="flex flex-col gap-3 rounded-xl border border-border/60 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold">
                    {f.home} vs {f.away}
                  </p>
                  <p className="text-xs text-muted">{f.kickoff}</p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    defaultValue={f.predictedScore?.split("-")[0] ?? ""}
                    placeholder="0"
                    className="h-9 w-12 rounded-lg border border-border bg-background text-center text-sm outline-none focus:border-accent"
                  />
                  <span className="text-muted">–</span>
                  <input
                    defaultValue={f.predictedScore?.split("-")[1] ?? ""}
                    placeholder="0"
                    className="h-9 w-12 rounded-lg border border-border bg-background text-center text-sm outline-none focus:border-accent"
                  />
                  <Button size="sm" variant={f.predicted ? "outline" : "primary"}>
                    {f.predicted ? "Update" : "Submit"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Leaderboard</CardTitle>
          </CardHeader>
          <RankedList data={predictionLeaderboard} valueKey="points" valueSuffix=" pts" />
        </Card>
      </div>
    </PageShell>
  );
}
