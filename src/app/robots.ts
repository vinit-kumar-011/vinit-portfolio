import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";

/**
 * Preview deployments are disallowed entirely so their URLs never compete with
 * the canonical domain; production allows everything and points at the sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  const preview = process.env.VERCEL_ENV === "preview";

  return {
    rules: preview
      ? [{ userAgent: "*", disallow: "/" }]
      : [
          {
            userAgent: "*",
            allow: "/",
          },
        ],
    sitemap: preview ? undefined : `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
