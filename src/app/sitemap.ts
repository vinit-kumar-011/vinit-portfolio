import type { MetadataRoute } from "next";
import { personal } from "@/config/personal";
import { featuredProjects } from "@/data/projects";
import { siteUrl } from "@/config/site";

/**
 * The résumé route is an honest placeholder and stays out of the sitemap until
 * a real document exists.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/projects`, changeFrequency: "monthly", priority: 0.9 },
    ...featuredProjects.map((project) => ({
      url: `${siteUrl}${project.links.caseStudy}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${siteUrl}/lab`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/contact`, changeFrequency: "yearly", priority: 0.6 },
  ];

  if (!personal.resumeIsPlaceholder) routes.push({ url: `${siteUrl}/resume`, changeFrequency: "monthly", priority: 0.5 });

  return routes;
}
