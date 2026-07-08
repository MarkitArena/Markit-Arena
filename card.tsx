import { ArrowDown, ArrowUp, Minus } from "lucide-react";

export function RankDelta({ rank, previousRank }: { rank: number; previousRank: number }) {
  const delta = previousRank - rank;
  if (delta > 0)
    return (
      <span className="inline-flex items-center gap-0.5 text-accent text-xs font-medium">
        <ArrowUp className="w-3 h-3" />
        {delta}
      </span>
    );
  if (delta < 0)
    return (
      <span className="inline-flex items-center gap-0.5 text-danger text-xs font-medium">
        <ArrowDown className="w-3 h-3" />
        {Math.abs(delta)}
      </span>
    );
  return (
    <span className="inline-flex items-center gap-0.5 text-muted text-xs font-medium">
      <Minus className="w-3 h-3" />
    </span>
  );
}
