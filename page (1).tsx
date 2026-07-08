import { uclQualifiers } from "@/lib/mock-data";

export function QualificationTracker() {
  const cutoffPoints = uclQualifiers[9]?.points ?? 0;
  const topPoints = uclQualifiers[0]?.points ?? 1;

  return (
    <div className="space-y-2">
      {uclQualifiers.slice(0, 10).map((m) => {
        const width = Math.max(8, (m.points / topPoints) * 100);
        return (
          <div key={m.rank} className="flex items-center gap-3">
            <span className="w-5 text-xs font-semibold text-muted">{m.rank}</span>
            <div className="flex-1">
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">{m.name}</span>
                <span className="text-muted">{m.points} pts</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent-2 to-accent"
                  style={{ width: `${width}%` }}
                />
              </div>
            </div>
          </div>
        );
      })}
      <p className="pt-2 text-xs text-muted">
        Qualification line sits at {cutoffPoints} pts — top 10 combined
        managers advance to the UCL Championship.
      </p>
    </div>
  );
}
