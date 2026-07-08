import { Card } from "@/components/ui/card";

const pillars = [
  {
    title: "Not a fantasy engine",
    body: "You still build your squad, pick your captain, and make transfers on the official Fantasy Premier League and UEFA Champions League Fantasy platforms. Markit Arena never touches your team.",
  },
  {
    title: "The scoreboard your rivalry deserves",
    body: "We pull in official standings and turn them into divisions, promotion and relegation, and a qualification race toward the UCL Championship.",
  },
  {
    title: "More ways to compete",
    body: "Predictions, Quiz Arena and Guess The Player give you extra ways to earn Arena Points between gameweeks — no waiting for Saturday.",
  },
  {
    title: "Built around your community",
    body: "Fan Clubs, achievements and leaderboards mean the banter has somewhere to live, all season long.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        What is <span className="text-accent">Markit Arena</span>?
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        Markit Arena is a companion competition, community, and prediction
        platform for Fantasy Premier League and UCL Fantasy managers. It is
        not affiliated with the Premier League or UEFA.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {pillars.map((p) => (
          <Card key={p.title}>
            <h3 className="text-sm font-semibold text-foreground">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
