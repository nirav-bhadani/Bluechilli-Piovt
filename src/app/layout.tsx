import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/site";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ChatWidget } from "@/components/chat/chat-widget";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Specialist SEMH Education in Leeds & Kirklees | Pivot Group",
  description: siteConfig.description,
  // Private client preview: never index (also enforced by robots.txt,
  // the X-Robots-Tag header in next.config and the password gate).
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
  icons: {
    icon: [
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/icons/favicon-180x180.png",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: siteConfig.name,
    title: "Specialist SEMH Education in Leeds & Kirklees",
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#15263a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        {/* Pivot's own theme styles. Served as-is (it uses native CSS nesting),
            so it stays outside the Tailwind/PostCSS build. */}
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/css/pivot-theme.css" />
        <link
          rel="preload"
          href="/fonts/poppins-v24-latin-regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/raleway-v37-latin-600.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      {/* Browser extensions add attributes to <body> before React loads. */}
      <body className="home page" suppressHydrationWarning>
        <SiteHeader />
        <main id="primary" className="site-main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <ChatWidget />
      </body>
    </html>
  );
}
