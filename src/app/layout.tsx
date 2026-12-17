import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import localFont from "next/font/local";
import { ThemeProvider } from "@/theme/ThemeProvider";
import { ProjectDialogProvider } from "@/components/projects/ProjectPreviewDialog";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EasterEgg } from "@/components/EasterEgg";
import { PersonJsonLd, WebsiteJsonLd } from "@/components/StructuredData";
import { personal } from "@/config/personal";
import { siteUrl } from "@/config/site";
import "./globals.css";

const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/InstrumentSerif-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument",
  display: "swap",
});

/**
 * Preview deployments (Vercel preview env) never index, so Google does not
 * duplicate the canonical production URL. Production keeps the default
 * (indexable) behaviour.
 */
export function generateMetadata(): Metadata {
  const preview = process.env.VERCEL_ENV === "preview";
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${personal.name} — ${personal.role}`,
      template: `%s | ${personal.name}`,
    },
    description: personal.description,
    authors: [{ name: personal.name, url: siteUrl }],
    creator: personal.name,
    publisher: personal.name,
    applicationName: `${personal.name} — ${personal.role}`,
    alternates: { canonical: "/" },
    openGraph: {
      title: `${personal.name} — ${personal.role}`,
      description: personal.description,
      type: "website",
      url: siteUrl,
      siteName: personal.name,
      locale: "en_US",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${personal.name} — ${personal.role}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${personal.name} — ${personal.role}`,
      description: personal.description,
      images: ["/opengraph-image"],
    },
    icons: { icon: "/icon.svg" },
    robots: preview
      ? { index: false, follow: false, nocache: true }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
        },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090b10" },
    { media: "(prefers-color-scheme: light)", color: "#f4efe7" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider>
          <ProjectDialogProvider>
            <a className="skip-link" href="#app-content">Skip to main content</a>
            <Navbar />
            {children}
            <Footer />
            <EasterEgg />
          </ProjectDialogProvider>
        </ThemeProvider>
        <PersonJsonLd />
        <WebsiteJsonLd />
      </body>
    </html>
  );
}
