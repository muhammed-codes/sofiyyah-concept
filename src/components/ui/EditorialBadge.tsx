import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface EditorialBadgeProps {
  children: ReactNode;
  tone?: "neutral" | "accent" | "dark";
  className?: string;
}

export function EditorialBadge({
  children,
  tone = "neutral",
  className,
}: EditorialBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-xs border px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.12em]",
        tone === "neutral" && "border-border-subtle bg-surface text-ink-muted",
        tone === "accent" &&
          "border-accent/35 bg-accent-soft text-accent-strong",
        tone === "dark" && "border-border-dark bg-ink-muted text-ink-on-dark",
        className,
      )}
    >
      {children}
    </span>
  );
}
