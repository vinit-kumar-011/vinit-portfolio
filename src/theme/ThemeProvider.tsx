"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Persistent dark / light / system theming.
 * `disableTransitionOnChange` prevents cross-fade flashes on theme switch —
 * the cinematic circular reveal is added in the motion stage.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // next-themes 0.4.6 places an inline bootstrap script in the provider tree.
  // Keep the server-rendered copy executable (prevents a theme flash), but
  // mark the client-rendered copy as a data block so React 19 does not warn
  // if a client navigation remounts the root provider. `scriptProps` is the
  // supported next-themes escape hatch; the script suppresses this type diff.
  const scriptType = typeof window === "undefined" ? "text/javascript" : "application/json";

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      themes={["dark", "light"]}
      enableSystem
      disableTransitionOnChange
      scriptProps={{ type: scriptType }}
    >
      {children}
    </NextThemesProvider>
  );
}
