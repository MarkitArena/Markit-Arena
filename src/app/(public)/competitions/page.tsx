import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const competitions = [
  {
    name: "Division 1",
    tag: "Fantasy Competition",
    description:
      "Displays official FPL league standings. The bottom three managers are relegated to Division 2 at season's end.",
    href: "/fantasy/division-1",
  },
  {
    name: "Division 2",
    tag: "Fantasy Competition",
    description:
      "Displays official FPL league standings. The top three managers are promoted to Division 1 at season's end.",
    href: "/fantasy/division-2",
  },
  {
    name: "UCL Championship",
    tag: "Fantasy Competition",
    description:
      "The top 10 combined managers from both divisions qualify for a season-ending Champions League-style knockout.",
    href: "/fantasy/ucl-championship",
  },
  {
    name: "Predictions",
    tag: "Weekly",
    description:
      "Call the scoreline for every fixture each gameweek and climb the Prediction Leaderboard.",
    href: "/predictions",
  },
  {
    name: "Quiz Arena",
    tag: "Anytime",
    description:
      "Timed quiz categories spanning history, transfers, tactics and Champions League legends.",
    href: "/quiz-arena",
  },
  {
    name: "Guess The Player",
    tag: "Daily",
    description:
      "A new mystery player every day. Fewer clues used means more Arena Points earned.",
    href: "/quiz-arena",
  },
];

export default function CompetitionsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        Competitions
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        Every way to compete on Markit Arena, from your official FPL league
        standings to daily prediction and quiz games.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {competitions.map((c) => (
          <Card key={c.name} className="flex flex-col justify-between">
            <div>
              <Badge tone="accent">{c.tag}</Badge>
              <h3 className="mt-3 text-lg font-bold">{c.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {c.description}
              </p>
            </div>
            <Link href={c.href} className="mt-5">
              <Button variant="outline" size="sm" className="w-full">
                Explore
              </Button>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
