"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PortfolioGalleryItem } from "@/types/content";
import { cn } from "@/lib/utils/cn";

interface PortfolioCarouselProps {
  items: readonly PortfolioGalleryItem[];
  projectTitle: string;
  priority?: boolean;
}

export function PortfolioCarousel({
  items,
  projectTitle,
  priority = false,
}: PortfolioCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = items.length;
  const activeItem = items[activeIndex] ?? items[0];

  function handlePrev(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }

  function handleNext(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % total);
  }

  function handleSelect(event: MouseEvent<HTMLButtonElement>, index: number) {
    event.preventDefault();
    event.stopPropagation();
    setActiveIndex(index);
  }

  if (!activeItem) {
    return null;
  }

  return (
    <div
      className="relative h-full w-full"
      role="region"
      aria-roledescription="carousel"
      aria-label={`${projectTitle} design slides`}
    >
      <div className="relative h-full w-full p-4 pb-14 sm:p-6 sm:pb-14">
        <div className="relative h-full w-full">
          {items.map((item, index) => (
            <Image
              key={item.src}
              src={item.src}
              alt={item.alt}
              fill
              priority={priority && index === 0}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 58vw, 760px"
              className={cn(
                "object-contain transition-opacity duration-300 ease-out",
                index === activeIndex
                  ? "opacity-100"
                  : "pointer-events-none opacity-0",
              )}
              aria-hidden={index !== activeIndex}
            />
          ))}
        </div>
      </div>

      {/* Previous / Next Controls */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xs border border-border-subtle bg-canvas/95 text-ink transition-colors duration-200 hover:border-accent-strong hover:bg-accent-strong hover:text-surface-pure sm:left-4"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xs border border-border-subtle bg-canvas/95 text-ink transition-colors duration-200 hover:border-accent-strong hover:bg-accent-strong hover:text-surface-pure sm:right-4"
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>

      {/* Bottom Indicator Bar */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between border-t border-border-subtle bg-canvas/95 px-4 py-2.5 text-xs text-ink-subtle backdrop-blur-xs">
        <span className="font-medium uppercase tracking-[0.12em]">
          Slide {activeIndex + 1} / {total}
        </span>

        <div className="flex items-center gap-2">
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.src}
                type="button"
                onClick={(event) => handleSelect(event, index)}
                aria-label={`View slide ${index + 1} of ${total}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "h-2 rounded-xs transition-all duration-200",
                  isActive
                    ? "w-6 bg-accent-strong"
                    : "w-2 bg-border hover:bg-ink",
                )}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
