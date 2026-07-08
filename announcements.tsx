"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Trophy,
  Target,
  Brain,
  UserSearch,
  Medal,
  Award,
  Users,
  User,
  Bell,
} from "lucide-react";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/fantasy", label: "Fantasy Competitions", icon: Trophy },
  { href: "/predictions", label: "Predictions", icon: Target },
  { href: "/quiz-arena", label: "Quiz Arena", icon: Brain },
  { href: "/guess-the-player", label: "Guess The Player", icon: UserSearch },
  { href: "/arena-points", label: "Arena Points", icon: Medal },
  { href: "/achievements", label: "Achievements", icon: Award },
  { href: "/fan-clubs", label: "Fan Clubs", icon: Users },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-sidebar md:flex">
      <div className="flex items-center gap-2 px-5 py-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
          <Trophy className="h-4 w-4" />
        </span>
        <span className="text-[15px] font-extrabold tracking-tight">
          MARKIT <span className="text-accent">ARENA</span>
        </span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2">
        {nav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-accent/10 text-accent"
                  : "text-muted hover:bg-white/5 hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-1 border-t border-border px-3 py-3">
        <Link
          href="/notifications"
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
            pathname === "/notifications"
              ? "bg-accent/10 text-accent"
              : "text-muted hover:bg-white/5 hover:text-foreground"
          )}
        >
          <Bell className="h-4 w-4" />
          Notifications
        </Link>
        <Link
          href="/profile"
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
            pathname === "/profile"
              ? "bg-accent/10 text-accent"
              : "text-muted hover:bg-white/5 hover:text-foreground"
          )}
        >
          <User className="h-4 w-4" />
          Profile
        </Link>
      </div>
    </aside>
  );
}
