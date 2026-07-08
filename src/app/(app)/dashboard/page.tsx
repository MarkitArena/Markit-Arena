import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RankedList } from "@/components/ui/ranked-list";
import { QualificationTracker } from "@/components/home/qualification-tracker";
import { Announcements } from "@/components/home/announcements";
import {
  currentUser,
  predictionLeaderboard,
  quizLeaderboard,
  currentGameweek,
} from "@/lib/mock-data";
import { Trophy, Target, Brain, Medal } from "lucide-react";

const stats = [
  { label: "Division", value: currentUser.division, icon: Trophy },
  { label: "Division rank", value: `#${currentUser.divisionRank}`, icon: Medal },
  { label: "Arena Points", value: currentUser.arenaPoints.toLocaleString(), icon: Target },
  { label: "Tier", value: currentUser.tier, icon: Brain },
];

export default function DashboardPage() {
  return (
    <PageShell title={`Welcome back, ${currentUser.name.split(" ")[0]}`}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className="flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-muted">{s.label}</p>
                <p className="text-lg font-bold">{s.value}</p>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Gameweek {currentGameweek.number}</CardTitle>
            <Badge tone="accent">{currentGameweek.status}</Badge>
          </CardHeader>
          <p className="text-sm text-muted">
            Your team is managed on the official FPL app — Markit Arena is
            tracking your league standings and Arena Points for this
            gameweek. Deadline: Sat 10:30.
          </p>
          <div className="mt-5">
            <QualificationTracker />
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Latest announcements</CardTitle>
          </CardHeader>
          <Announcements />
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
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
      </div>
    </PageShell>
  );
}
