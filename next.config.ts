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
  images: {
    deviceSizes: [256, 384, 640, 768, 1024, 1280],
    imageSizes: [],
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        // Hero artwork is content-stable; long-cache it so repeat visits and
        // deep links do not re-download the LCP region.
        source: "/assets/hero/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
