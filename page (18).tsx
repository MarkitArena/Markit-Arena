import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StandingsTable } from "@/components/ui/standings-table";
import { division2Standings } from "@/lib/mock-data";

export default function Division2Page() {
  return (
    <PageShell title="Division 2">
      <Card className="mb-5 flex items-center justify-between">
        <div>
          <Badge tone="accent">Top 3 promoted</Badge>
          <p className="mt-2 text-sm text-muted">
            Standings mirror your official FPL league. Promotion is decided
            on final points at season end.
          </p>
        </div>
      </Card>
      <StandingsTable data={division2Standings} highlightTop={3} />
    </PageShell>
  );
}
