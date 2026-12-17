import type { MetadataRoute } from "next";
import { featuredProjects } from "@/data/projects";
import { siteUrl } from "@/config/site";

/**
 * No canonical origin is guessed. Configure NEXT_PUBLIC_SITE_URL with the
 * confirmed production origin before emitting absolute sitemap URLs.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const routes = [
    "/",
    "/projects",
    "/lab",
    "/about",
    "/contact",
    ...featuredProjects.map((project) => project.links.caseStudy),
  ];

  return routes.map((route) => ({
    url: new URL(route, siteUrl).toString(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/projects" ? 0.9 : 0.7,
  }));
}
