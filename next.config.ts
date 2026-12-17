import type { NextConfig } from "next";

/**
 * Image pipeline notes:
 * - `deviceSizes` is trimmed to the widths the layout actually uses, so the
 *   hero (the LCP region on mobile) never downloads a 1920px variant for a
 *   ~250px slot.
 * - AVIF is offered first; the optimizer falls back to WebP by Accept header.
 * - The transparent alpha assets (portal ring, subject cutout) are served
 *   through the optimizer as well: the current resize pipeline preserves the
 *   emitted-colour + intensity-matte alpha channel (verified pixel-for-pixel
 *   against the source), which cuts the mobile hero from ~590KB to ~120KB.
 */

/**
 * Security headers. The Content-Security-Policy is scoped to this exact
 * architecture: no third-party script, style, font or image host, no eval, and
 * no external stylesheet. Fonts are self-hosted by next/font at build time, so
 * `font-src` needs no remote origin.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  // All imagery is local or an inline data/blob URL; no third-party image host.
  "img-src 'self' data: blob:",
  // Fonts are self-hosted by next/font (downloaded at build time).
  "font-src 'self' data:",
  // `unsafe-inline` is required by the Tailwind v4 stylesheet and by the
  // inline transform styles motion writes at runtime.
  "style-src 'self' 'unsafe-inline'",
  // `unsafe-inline` is required: Next.js streams React Flight data and the
  // theme bootstrap as inline scripts. No third-party script host is allowed,
  // and `unsafe-eval` is deliberately absent.
  "script-src 'self' 'unsafe-inline'",
  // Public GitHub REST calls only — there is no analytics or tracking beacon.
  "connect-src 'self' https://api.github.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  devIndicators: false,
  // No framework fingerprint in the response headers.
  poweredByHeader: false,
  images: {
    deviceSizes: [256, 384, 640, 768, 1024, 1280],
    imageSizes: [],
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        // Keep a replaceable résumé filename fresh and out of search results;
        // the semantic HTML page is the canonical recruiter destination.
        source: "/Vinit_Kumar_Resume.pdf",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
      {
        // Hero artwork is content-stable; long-cache it so repeat visits and
        // deep links do not re-download the LCP region.
        source: "/assets/hero/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
