import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StandingsTable } from "@/components/ui/standings-table";
import { division1Standings } from "@/lib/mock-data";

export default function Division1Page() {
  return (
    <PageShell title="Division 1">
      <Card className="mb-5 flex items-center justify-between">
        <div>
          <Badge tone="danger">Bottom 3 relegated</Badge>
          <p className="mt-2 text-sm text-muted">
            Standings mirror your official FPL league. Relegation is decided
            on final points at season end.
          </p>
        </div>
      </Card>
      <StandingsTable data={division1Standings} highlightBottom={3} />
    </PageShell>
  );
}
