"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Persistent dark / light / system theming.
 * `disableTransitionOnChange` prevents cross-fade flashes on theme switch —
 * the cinematic circular reveal is added in the motion stage.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      themes={["dark", "light"]}
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
