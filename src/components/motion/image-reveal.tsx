"use client";

import type { ReactNode } from "react";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils/cn";

interface ImageRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Portfolio & portrait artwork frame reveal.
 * Gentle opacity + subtle scale settle without cropping or distorting imagery.
 */
export function ImageReveal({
  children,
  delay = 0,
  className,
}: ImageRevealProps) {
  const { ref, isVisible } = useInView<HTMLDivElement>({ threshold: 0.08 });

  return (
    <div
      ref={ref}
      data-visible={isVisible ? "true" : "false"}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn("motion-image-reveal", className)}
    >
      {children}
    </div>
  );
}
