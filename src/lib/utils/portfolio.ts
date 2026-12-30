import {
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
  type PortfolioProject,
} from "@/types/content";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";

export const VIEW_ALL_CATEGORY = "All" as const;
export type PortfolioFilterValue = typeof VIEW_ALL_CATEGORY | PortfolioCategory;

export function isValidPortfolioCategory(
  value: string | undefined | null,
): value is PortfolioCategory {
  if (!value) return false;
  return (PORTFOLIO_CATEGORIES as readonly string[]).includes(value);
}

export function filterPortfolioProjects(
  projects: readonly PortfolioProject[],
  category: PortfolioFilterValue,
): PortfolioProject[] {
  if (category === VIEW_ALL_CATEGORY) {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export function getPortfolioCategoryCounts(
  projects: readonly PortfolioProject[],
): Record<PortfolioFilterValue, number> {
  const counts = {
    [VIEW_ALL_CATEGORY]: projects.length,
  } as Record<PortfolioFilterValue, number>;

  for (const category of PORTFOLIO_CATEGORIES) {
    counts[category] = projects.filter(
      (project) => project.category === category,
    ).length;
  }

  return counts;
}

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(
  currentSlug: string,
): PortfolioProject | undefined {
  const index = PORTFOLIO_PROJECTS.findIndex(
    (project) => project.slug === currentSlug,
  );
  if (index === -1 || PORTFOLIO_PROJECTS.length < 2) {
    return undefined;
  }
  return PORTFOLIO_PROJECTS[(index + 1) % PORTFOLIO_PROJECTS.length];
}

export function getFeaturedProjects(): PortfolioProject[] {
  return PORTFOLIO_PROJECTS.filter((project) => project.featured);
}
