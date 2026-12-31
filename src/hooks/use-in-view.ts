"use client";

import { useEffect, useRef, useState } from "react";
import { MOTION_CONFIG } from "@/lib/motion/motion-config";

interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

/**
 * Lightweight, zero-dependency IntersectionObserver hook.
 * Respects `prefers-reduced-motion` and gracefully reveals immediately
 * when IntersectionObserver is unavailable.
 */
export function useInView<T extends HTMLElement>(
  options: UseInViewOptions = {},
) {
  const {
    threshold = MOTION_CONFIG.viewport.threshold,
    rootMargin = MOTION_CONFIG.viewport.rootMargin,
    once = true,
  } = options;

  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, isVisible };
}
