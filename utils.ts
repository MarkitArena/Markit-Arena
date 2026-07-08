import { PageShell } from "@/components/layout/page-shell";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RankedList } from "@/components/ui/ranked-list";
import { quizCategories, quizLeaderboard } from "@/lib/mock-data";

export default function QuizArenaAppPage() {
  return (
    <PageShell title="Quiz Arena">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          {quizCategories.map((c) => (
            <Card key={c.id} className="flex flex-col justify-between">
              <div>
                <Badge
                  tone={
                    c.difficulty === "Hard"
                      ? "danger"
                      : c.difficulty === "Medium"
                      ? "warning"
                      : "accent"
                  }
                >
                  {c.difficulty}
                </Badge>
                <h3 className="mt-3 text-base font-bold">{c.name}</h3>
                <p className="mt-1 text-sm text-muted">{c.questions} questions</p>
              </div>
              <Button size="sm" className="mt-4 w-full">
                Start quiz
              </Button>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Leaderboard</CardTitle>
          </CardHeader>
          <RankedList data={quizLeaderboard} valueKey="score" />
        </Card>
      </div>
    </PageShell>
  );
}
