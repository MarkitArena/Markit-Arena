import { Manager } from "@/lib/mock-data";
import { RankDelta } from "@/components/ui/rank-delta";
import { cn } from "@/lib/utils";

export function StandingsTable({
  data,
  highlightTop,
  highlightBottom,
}: {
  data: Manager[];
  highlightTop?: number;
  highlightBottom?: number;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-white/[0.02] text-left text-xs uppercase tracking-wide text-muted">
            <th className="px-4 py-3 font-medium">Rank</th>
            <th className="px-4 py-3 font-medium">Manager</th>
            <th className="px-4 py-3 font-medium">Team</th>
            <th className="px-4 py-3 text-right font-medium">GW</th>
            <th className="px-4 py-3 text-right font-medium">Points</th>
          </tr>
        </thead>
        <tbody>
          {data.map((m, idx) => {
            const isTop = highlightTop ? idx < highlightTop : false;
            const isBottom = highlightBottom
              ? idx >= data.length - highlightBottom
              : false;
            return (
              <tr
                key={m.rank}
                className={cn(
                  "border-b border-border/60 last:border-0",
                  isTop && "bg-accent/5",
                  isBottom && "bg-danger/5"
                )}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{m.rank}</span>
                    <RankDelta rank={m.rank} previousRank={m.previousRank} />
                  </div>
                </td>
                <td className="px-4 py-3 font-medium">{m.name}</td>
                <td className="px-4 py-3 text-muted">{m.teamName}</td>
                <td className="px-4 py-3 text-right text-muted">{m.gwPoints}</td>
                <td className="px-4 py-3 text-right font-semibold text-foreground">
                  {m.points}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
