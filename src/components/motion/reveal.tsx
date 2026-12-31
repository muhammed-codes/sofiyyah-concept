"use client";

import type { ReactNode } from "react";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils/cn";

export type RevealVariant = "fade-up" | "fade" | "slide-in";

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

/**
 * Editorial scroll-triggered reveal primitive.
 * Settles once into view using transform + opacity only.
 */
export function Reveal({
  children,
  variant = "fade-up",
  delay = 0,
  className,
}: RevealProps) {
  const { ref, isVisible } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      data-variant={variant}
      data-visible={isVisible ? "true" : "false"}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn("motion-reveal", className)}
    >
      {children}
    </div>
  );
}
