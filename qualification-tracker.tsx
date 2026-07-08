import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-muted">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="font-extrabold text-foreground tracking-tight">
              MARKIT <span className="text-accent">ARENA</span>
            </p>
            <p className="mt-2 leading-relaxed">
              Markit Arena is a companion competition and community platform.
              Team management happens on the official Fantasy Premier League
              and UEFA Champions League Fantasy platforms — Markit Arena is
              not affiliated with the Premier League or UEFA.
            </p>
          </div>
          <div className="flex gap-12">
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-foreground">Platform</span>
              <Link href="/competitions" className="hover:text-foreground">Competitions</Link>
              <Link href="/predictions" className="hover:text-foreground">Predictions</Link>
              <Link href="/quiz-arena" className="hover:text-foreground">Quiz Arena</Link>
              <Link href="/leaderboards" className="hover:text-foreground">Leaderboards</Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-foreground">Company</span>
              <Link href="/about" className="hover:text-foreground">About</Link>
              <Link href="/login" className="hover:text-foreground">Log in</Link>
              <Link href="/register" className="hover:text-foreground">Join free</Link>
            </div>
          </div>
        </div>
        <p className="mt-8 text-xs text-muted/70">
          © {new Date().getFullYear()} Markit Arena. All club names and player
          references are used for descriptive purposes only.
        </p>
      </div>
    </footer>
  );
}
