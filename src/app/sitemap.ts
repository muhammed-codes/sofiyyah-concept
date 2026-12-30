import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";

const STATIC_ROUTES = [
  "",
  "/about",
  "/services",
  "/portfolio",
  "/testimonials",
  "/faqs",
  "/contact",
  "/consultation",
  "/privacy-policy",
  "/terms-of-service",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route || "/"}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/portfolio" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/services" || route === "/portfolio" ? 0.9 : 0.7,
  }));

  const portfolioEntries: MetadataRoute.Sitemap = PORTFOLIO_PROJECTS.map(
    (project) => ({
      url: `${baseUrl}/portfolio/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    }),
  );

  return [...staticEntries, ...portfolioEntries];
}
