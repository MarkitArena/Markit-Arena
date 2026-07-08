import { Bell, Search } from "lucide-react";
import { currentUser } from "@/lib/mock-data";
import Link from "next/link";

export function Topbar({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border bg-background/80 px-6 py-4 backdrop-blur">
      <h1 className="text-lg font-bold tracking-tight">{title}</h1>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-muted md:flex">
          <Search className="h-4 w-4" />
          <input
            placeholder="Search managers, quizzes..."
            className="w-48 bg-transparent outline-none placeholder:text-muted"
          />
        </div>
        <Link
          href="/notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-muted hover:text-foreground"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent-2 text-[10px] font-bold text-white">
            2
          </span>
        </Link>
        <Link href="/profile" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-2/20 text-sm font-bold text-[#c4b5fd]">
            {currentUser.name.split(" ").map((n) => n[0]).join("")}
          </div>
        </Link>
      </div>
    </div>
  );
}
