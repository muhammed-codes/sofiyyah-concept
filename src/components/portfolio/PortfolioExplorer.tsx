"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  PORTFOLIO_CATEGORIES,
  type PortfolioProject,
} from "@/types/content";
import {
  filterPortfolioProjects,
  getPortfolioCategoryCounts,
  isValidPortfolioCategory,
  VIEW_ALL_CATEGORY,
  type PortfolioFilterValue,
} from "@/lib/utils/portfolio";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { ImageReveal } from "@/components/motion/image-reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

interface PortfolioExplorerProps {
  projects: readonly PortfolioProject[];
}

const FILTER_OPTIONS: readonly PortfolioFilterValue[] = [
  VIEW_ALL_CATEGORY,
  ...PORTFOLIO_CATEGORIES,
];

export function PortfolioExplorer({ projects }: PortfolioExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const rawCategory = searchParams.get("category");
  const activeCategory: PortfolioFilterValue = isValidPortfolioCategory(
    rawCategory,
  )
    ? rawCategory
    : VIEW_ALL_CATEGORY;

  const counts = useMemo(
    () => getPortfolioCategoryCounts(projects),
    [projects],
  );

  const filteredProjects = useMemo(
    () => filterPortfolioProjects(projects, activeCategory),
    [projects, activeCategory],
  );

  function handleSelectCategory(category: PortfolioFilterValue) {
    const nextParams = new URLSearchParams(searchParams.toString());
    if (category === VIEW_ALL_CATEGORY) {
      nextParams.delete("category");
    } else {
      nextParams.set("category", category);
    }
    const queryString = nextParams.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  }

  return (
    <div>
      {/* Category Filter Bar */}
      <div
        role="group"
        aria-label="Filter portfolio by category"
        className="flex flex-wrap items-center gap-2 border-y border-border-subtle py-5"
      >
        {FILTER_OPTIONS.map((category) => {
          const isActive = activeCategory === category;
          const label =
            category === VIEW_ALL_CATEGORY ? "View All" : category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => handleSelectCategory(category)}
              aria-pressed={isActive}
              className={cn(
                "inline-flex min-h-10 items-center gap-1.5 rounded-xs border px-3 py-2 text-xs font-medium tracking-[0.04em] transition-colors duration-200",
                isActive
                  ? "border-accent-strong bg-accent-strong text-surface-pure"
                  : "border-border-subtle bg-canvas text-ink-muted hover:border-ink hover:text-ink",
              )}
            >
              <span>{label}</span>
              <span
                className={cn(
                  "text-[0.68rem]",
                  isActive ? "text-surface-pure/80" : "text-ink-subtle",
                )}
              >
                ({counts[category]})
              </span>
            </button>
          );
        })}
      </div>

      {/* Results Grid or Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="mt-12 border border-border-subtle bg-surface/60 p-10 text-center">
          <p className="font-editorial text-2xl text-ink">
            No published projects in &ldquo;{activeCategory}&rdquo; yet.
          </p>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-muted">
            Selected work for this category is currently being compiled. View
            all available portfolio frameworks or contact us to discuss a
            similar project.
          </p>
          <div className="mt-6">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleSelectCategory(VIEW_ALL_CATEGORY)}
            >
              View All Work
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 lg:grid-cols-12">
          {filteredProjects.map((project, index) => {
            // Editorial alternating asymmetric rhythm on desktop
            const isWide = index % 3 === 0;
            const colSpanClass = isWide ? "lg:col-span-7" : "lg:col-span-5";
            const offsetClass =
              !isWide && index % 3 === 1 ? "lg:pt-10" : undefined;

            return (
              <ImageReveal
                key={project.slug}
                delay={index % 2 === 1 ? 180 : 0}
                className={cn(colSpanClass, offsetClass)}
              >
                <PortfolioCard
                  project={project}
                  aspectClassName={isWide ? "aspect-[5/5]" : "aspect-[4/5]"}
                  priority={index === 0}
                />
              </ImageReveal>
            );
          })}
        </div>
      )}
    </div>
  );
}
