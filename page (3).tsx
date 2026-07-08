import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { division1Standings, division2Standings, currentGameweek } from "@/lib/mock-data";
import { Radio } from "lucide-react";

export function Hero() {
  const d1Leader = division1Standings[0];
  const d2Leader = division2Standings[0];

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col items-start gap-6">
          <Badge tone="accent" className="gap-1.5">
            <Radio className="h-3 w-3 animate-pulse-slow" />
            Gameweek {currentGameweek.number} · {currentGameweek.status}
          </Badge>

          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Your FPL rivalry deserves a{" "}
            <span className="text-accent">real scoreboard</span>.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted">
            Markit Arena tracks your official Fantasy Premier League and UCL
            Fantasy leagues, then layers on predictions, quizzes and
            leaderboards so your rivalry never ends at the final whistle.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button size="lg">Join the Arena</Button>
            <Button size="lg" variant="outline">
              See how it works
            </Button>
          </div>

          <div className="mt-8 grid w-full max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3">
            <ScoreboardStat label="Division 1 leader" name={d1Leader.name} value={`${d1Leader.points} pts`} />
            <ScoreboardStat label="Division 2 leader" name={d2Leader.name} value={`${d2Leader.points} pts`} />
            <ScoreboardStat label="Deadline" name="Sat 10:30" value="Lock in now" accent="violet" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ScoreboardStat({
  label,
  name,
  value,
  accent = "green",
}: {
  label: string;
  name: string;
  value: string;
  accent?: "green" | "violet";
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <p className="text-xs uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-1 truncate text-sm font-semibold">{name}</p>
      <p
        className={
          "mt-1 text-sm font-bold " +
          (accent === "violet" ? "text-[#c4b5fd]" : "text-accent")
        }
      >
        {value}
      </p>
    </div>
  );
}
