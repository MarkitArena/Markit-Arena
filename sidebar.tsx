import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

type Tone = "accent" | "violet" | "muted" | "danger" | "warning";

const tones: Record<Tone, string> = {
  accent: "bg-accent/15 text-accent border-accent/30",
  violet: "bg-accent-2/15 text-[#c4b5fd] border-accent-2/40",
  muted: "bg-white/5 text-muted border-border",
  danger: "bg-danger/15 text-danger border-danger/30",
  warning: "bg-warning/15 text-warning border-warning/30",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

export function Badge({ className, tone = "muted", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
        tones[tone],
        className
      )}
      {...props}
    />
  );
}
