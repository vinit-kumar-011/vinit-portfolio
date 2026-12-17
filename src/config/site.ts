/**
 * Canonical site origin.
 *
 * The portfolio is launched at https://vinitdev.cv, so that is the default
 * canonical origin. Set NEXT_PUBLIC_SITE_URL to override it — a preview
 * deployment can then emit its own canonical URLs instead of claiming the
 * production domain.
 */
const PRODUCTION_ORIGIN = "https://vinitdev.cv";

const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();

function normalise(raw: string): string {
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error("NEXT_PUBLIC_SITE_URL must be a valid absolute URL.");
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error("NEXT_PUBLIC_SITE_URL must use https:// or http://.");
  }
  return parsed.origin;
}

export const siteUrl: string = configured ? normalise(configured) : PRODUCTION_ORIGIN;

export const siteName = "Vinit Kumar";
