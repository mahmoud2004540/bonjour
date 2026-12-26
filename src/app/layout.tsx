import type { Metadata, Viewport } from "next";
import { Amiri, EB_Garamond, IBM_Plex_Sans_Arabic, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_ORIGIN } from "@/lib/site";
import { THEME_BOOT_SCRIPT } from "@/application/theme";

/** Text: one sober family drawn for both Arabic and Latin */
const plex = IBM_Plex_Sans_Arabic({
  variable: "--font-sans",
  subsets: ["arabic", "latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Headings: the book faces of each script, Garamond for French and Amiri (Naskh) for Arabic */
const garamond = EB_Garamond({
  variable: "--font-latin-serif",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});
const amiri = Amiri({
  variable: "--font-arabic-serif",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: "Bonjour",
  description: "Learn French from A1 to C2, step by step.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0b2265" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0e18" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body
        className={`${plex.variable} ${garamond.variable} ${amiri.variable} ${jetbrainsMono.variable} font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
