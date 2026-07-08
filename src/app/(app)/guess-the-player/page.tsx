import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { guessThePlayerRound } from "@/lib/mock-data";
import { Lightbulb } from "lucide-react";

export default function GuessThePlayerPage() {
  return (
    <PageShell title="Guess The Player">
      <Card className="mx-auto max-w-2xl">
        <CardHeader>
          <CardTitle>Today&apos;s mystery player</CardTitle>
          <Badge tone="accent">{guessThePlayerRound.pointsRemaining} pts available</Badge>
        </CardHeader>

        <div className="space-y-3">
          {guessThePlayerRound.clues.map((clue, i) => (
            <div
              key={i}
              className="flex items-start gap-3 rounded-xl border border-border/60 p-3"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                <Lightbulb className="h-3 w-3" />
              </span>
              <p className="text-sm text-muted">{clue}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex gap-2">
          <input
            placeholder="Type your guess..."
            className="flex-1 rounded-xl border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-accent"
          />
          <Button>Guess</Button>
        </div>
        <button className="mt-3 text-xs font-medium text-muted hover:text-foreground">
          Reveal next clue (−100 pts)
        </button>
      </Card>
    </PageShell>
  );
}
