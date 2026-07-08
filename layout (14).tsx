import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { division1Standings, division2Standings, uclQualifiers } from "@/lib/mock-data";

const sections = [
  {
    name: "Division 1",
    href: "/fantasy/division-1",
    tag: "12 managers",
    leader: division1Standings[0],
    note: "Bottom three are relegated at season end.",
  },
  {
    name: "Division 2",
    href: "/fantasy/division-2",
    tag: "10 managers",
    leader: division2Standings[0],
    note: "Top three are promoted at season end.",
  },
  {
    name: "UCL Championship",
    href: "/fantasy/ucl-championship",
    tag: "Top 10 qualify",
    leader: uclQualifiers[0],
    note: "Combined managers from both divisions.",
  },
];

export default function FantasyHubPage() {
  return (
    <PageShell title="Fantasy Competitions">
      <p className="mb-6 max-w-2xl text-sm text-muted">
        These track the standings from your official FPL leagues — no
        transfers or squad management happens here.
      </p>

      <div className="grid gap-5 md:grid-cols-3">
        {sections.map((s) => (
          <Card key={s.name} className="flex flex-col justify-between">
            <div>
              <Badge tone="accent">{s.tag}</Badge>
              <h3 className="mt-3 text-lg font-bold">{s.name}</h3>
              <p className="mt-2 text-sm text-muted">
                Leading: <span className="text-foreground font-medium">{s.leader.name}</span> · {s.leader.points} pts
              </p>
              <p className="mt-2 text-xs text-muted">{s.note}</p>
            </div>
            <Link href={s.href} className="mt-5">
              <Button variant="outline" size="sm" className="w-full">
                View table
              </Button>
            </Link>
          </Card>
        ))}
      </div>

      <Card className="mt-5">
        <h3 className="text-sm font-semibold">Road to UCL</h3>
        <p className="mt-2 text-sm text-muted">
          Follow the qualification race gameweek by gameweek.
        </p>
        <Link href="/fantasy/road-to-ucl" className="mt-4 inline-block">
          <Button variant="ghost" size="sm">View the tracker →</Button>
        </Link>
      </Card>
    </PageShell>
  );
}
