import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { achievements } from "@/lib/mock-data";
import { Award, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AchievementsPage() {
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <PageShell title="Achievements">
      <p className="mb-5 text-sm text-muted">
        {unlockedCount} of {achievements.length} unlocked
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a) => (
          <Card
            key={a.id}
            className={cn("flex items-start gap-3", !a.unlocked && "opacity-60")}
          >
            <span
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                a.unlocked ? "bg-accent/15 text-accent" : "bg-white/5 text-muted"
              )}
            >
              {a.unlocked ? <Award className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
            </span>
            <div>
              <p className="text-sm font-semibold">{a.name}</p>
              <p className="mt-1 text-xs text-muted">{a.description}</p>
              {a.unlocked && (
                <Badge tone="accent" className="mt-2">
                  Unlocked
                </Badge>
              )}
            </div>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
