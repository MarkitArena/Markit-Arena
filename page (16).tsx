import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StandingsTable } from "@/components/ui/standings-table";
import { uclQualifiers } from "@/lib/mock-data";

export default function UclChampionshipPage() {
  return (
    <PageShell title="UCL Championship">
      <Card className="mb-5">
        <Badge tone="violet">Top 10 combined managers qualify</Badge>
        <p className="mt-2 text-sm text-muted">
          Ranked by combined points across Division 1 and Division 2. The
          qualified group advances to a season-ending knockout.
        </p>
      </Card>
      <StandingsTable data={uclQualifiers} highlightTop={10} />
    </PageShell>
  );
}
