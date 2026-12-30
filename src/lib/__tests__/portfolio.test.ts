import { describe, expect, it } from "vitest";
import { PORTFOLIO_CATEGORIES } from "@/types/content";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import {
  filterPortfolioProjects,
  getNextProject,
  getPortfolioCategoryCounts,
  getProjectBySlug,
  isValidPortfolioCategory,
  VIEW_ALL_CATEGORY,
} from "@/lib/utils/portfolio";

describe("Portfolio filtering and lookup", () => {
  it("supports all five required portfolio categories", () => {
    expect(PORTFOLIO_CATEGORIES).toEqual([
      "Brand Identity & Branding",
      "Marketing & Advertising Designs",
      "Social Media Designs",
      "Campaigns & Creative Projects",
      "Creative Direction & Strategy",
    ]);
  });

  it("returns all projects when View All is selected", () => {
    const result = filterPortfolioProjects(
      PORTFOLIO_PROJECTS,
      VIEW_ALL_CATEGORY,
    );
    expect(result).toHaveLength(PORTFOLIO_PROJECTS.length);
  });

  it("filters accurately for each valid category", () => {
    for (const category of PORTFOLIO_CATEGORIES) {
      const filtered = filterPortfolioProjects(PORTFOLIO_PROJECTS, category);
      expect(filtered.length).toBeGreaterThan(0);
      expect(filtered.every((item) => item.category === category)).toBe(true);
    }
  });

  it("validates category strings safely", () => {
    expect(isValidPortfolioCategory("Brand Identity & Branding")).toBe(true);
    expect(isValidPortfolioCategory("Logo Design")).toBe(false);
    expect(isValidPortfolioCategory(null)).toBe(false);
    expect(isValidPortfolioCategory("")).toBe(false);
  });

  it("calculates accurate category counts", () => {
    const counts = getPortfolioCategoryCounts(PORTFOLIO_PROJECTS);
    expect(counts[VIEW_ALL_CATEGORY]).toBe(PORTFOLIO_PROJECTS.length);

    const sumOfCategories = PORTFOLIO_CATEGORIES.reduce(
      (sum, category) => sum + counts[category],
      0,
    );
    expect(sumOfCategories).toBe(PORTFOLIO_PROJECTS.length);
  });

  it("resolves case studies by slug and cycles to next project", () => {
    const first = PORTFOLIO_PROJECTS[0];
    expect(first).toBeDefined();
    if (!first) return;

    expect(getProjectBySlug(first.slug)?.title).toBe(first.title);
    expect(getProjectBySlug("non-existent-slug")).toBeUndefined();

    const next = getNextProject(first.slug);
    expect(next).toBeDefined();
    expect(next?.slug).not.toBe(first.slug);
  });
});
