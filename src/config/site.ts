const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

/**
 * Set NEXT_PUBLIC_SITE_URL only after the production origin is confirmed.
 * Leaving it unset intentionally avoids inventing a canonical domain; in that
 * case page titles/descriptions still work but canonical and sitemap URLs are
 * omitted until deployment configuration supplies the real origin.
 */
export const siteUrl = configuredSiteUrl
  ? (() => {
      let parsed: URL;
      try {
        parsed = new URL(configuredSiteUrl);
      } catch {
        throw new Error("NEXT_PUBLIC_SITE_URL must be a valid absolute URL.");
      }

      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        throw new Error("NEXT_PUBLIC_SITE_URL must use https:// or http://.");
      }

      return parsed.origin;
    })()
  : undefined;

export const siteName = "Vinit Kumar";
