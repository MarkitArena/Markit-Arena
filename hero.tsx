import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Trophy } from "lucide-react";

const links = [
  { href: "/competitions", label: "Competitions" },
  { href: "/predictions", label: "Predictions" },
  { href: "/quiz-arena", label: "Quiz Arena" },
  { href: "/leaderboards", label: "Leaderboards" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
            <Trophy className="h-4 w-4" />
          </span>
          <span className="text-[17px] font-extrabold tracking-tight">
            MARKIT <span className="text-accent">ARENA</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Log in
            </Button>
          </Link>
          <Link href="/register">
            <Button variant="primary" size="sm">
              Join free
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
