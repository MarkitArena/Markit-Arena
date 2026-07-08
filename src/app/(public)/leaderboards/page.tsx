import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { RankedList } from "@/components/ui/ranked-list";
import {
  predictionLeaderboard,
  quizLeaderboard,
  arenaRankings,
} from "@/lib/mock-data";

export default function LeaderboardsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        Leaderboards
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        Every leaderboard on Markit Arena, in one place.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Prediction leaderboard</CardTitle>
          </CardHeader>
          <RankedList data={predictionLeaderboard} valueKey="points" valueSuffix=" pts" />
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Quiz Arena leaderboard</CardTitle>
          </CardHeader>
          <RankedList data={quizLeaderboard} valueKey="score" />
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Arena rankings</CardTitle>
          </CardHeader>
          <RankedList data={arenaRankings} valueKey="arenaPoints" />
        </Card>
      </div>
    </div>
  );
}
