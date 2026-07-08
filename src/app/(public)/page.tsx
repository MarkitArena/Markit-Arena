import { Hero } from "@/components/home/hero";
import { Announcements } from "@/components/home/announcements";
import { QualificationTracker } from "@/components/home/qualification-tracker";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { RankedList } from "@/components/ui/ranked-list";
import {
  predictionLeaderboard,
  quizLeaderboard,
  arenaRankings,
} from "@/lib/mock-data";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>UCL Championship qualification tracker</CardTitle>
              <Link
                href="/fantasy/ucl-championship"
                className="text-xs font-medium text-accent hover:underline"
              >
                View full bracket
              </Link>
            </CardHeader>
            <QualificationTracker />
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Latest announcements</CardTitle>
            </CardHeader>
            <Announcements />
          </Card>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Prediction leaderboard</CardTitle>
              <Link
                href="/predictions"
                className="text-xs font-medium text-accent hover:underline"
              >
                Play now
              </Link>
            </CardHeader>
            <RankedList data={predictionLeaderboard} valueKey="points" valueSuffix=" pts" />
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quiz Arena leaderboard</CardTitle>
              <Link
                href="/quiz-arena"
                className="text-xs font-medium text-accent hover:underline"
              >
                Play now
              </Link>
            </CardHeader>
            <RankedList data={quizLeaderboard} valueKey="score" />
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Arena rankings</CardTitle>
              <Link
                href="/leaderboards"
                className="text-xs font-medium text-accent hover:underline"
              >
                View all
              </Link>
            </CardHeader>
            <RankedList data={arenaRankings} valueKey="arenaPoints" />
          </Card>
        </div>
      </section>
    </>
  );
}
