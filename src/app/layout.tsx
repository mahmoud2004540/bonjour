import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Readex_Pro } from "next/font/google";
import "./globals.css";
import { SITE_ORIGIN } from "@/lib/site";
import { THEME_BOOT_SCRIPT } from "@/application/theme";

/** One family drawn for both Arabic and Latin, so mixed lines share weight and height */
const readex = Readex_Pro({
  variable: "--font-sans",
  subsets: ["arabic", "latin", "latin-ext"],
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
    { media: "(prefers-color-scheme: light)", color: "#002395" },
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
        className={`${readex.variable} ${jetbrainsMono.variable} font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
