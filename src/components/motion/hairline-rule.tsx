"use client";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils/cn";

interface HairlineRuleProps {
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Architectural 1px rule that draws smoothly from left to right on enter.
 */
export function HairlineRule({
  className,
  tone = "light",
}: HairlineRuleProps) {
  const { ref, isVisible } = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-visible={isVisible ? "true" : "false"}
      className={cn(
        "motion-hairline h-px w-full",
        tone === "dark" ? "bg-border-dark" : "bg-border-subtle",
        className,
      )}
    />
  );
}
