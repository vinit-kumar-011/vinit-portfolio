import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import localFont from "next/font/local";
import { ThemeProvider } from "@/theme/ThemeProvider";
import { ProjectDialogProvider } from "@/components/projects/ProjectPreviewDialog";
import { Navbar } from "@/components/navigation/Navbar";
import { personal } from "@/config/personal";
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

export const metadata: Metadata = {
  title: `${personal.name} — ${personal.role}`,
  description: personal.description,
  authors: [{ name: personal.name }],
  openGraph: {
    title: `${personal.name} — ${personal.role}`,
    description: personal.description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090b10" },
    { media: "(prefers-color-scheme: light)", color: "#f4efe7" },
  ],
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
            <Navbar />
            {children}
          </ProjectDialogProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
