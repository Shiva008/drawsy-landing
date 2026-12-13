import type { Metadata } from "next";
import { Fustat, Geist } from "next/font/google";
import localFont from "next/font/local";
import { HashScrollRoot } from "@/components/motion/HashScrollRoot";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { SiteIntro } from "@/components/marketing/SiteIntro";
import { RevealRoot } from "@/components/motion/RevealRoot";
import { seoConfig } from "@/config/seo";
import { siteConfig } from "@/config/site";
import "lenis/dist/lenis.css";
import "./globals.css";

const fustat = Fustat({
  variable: "--font-fustat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const excalifont = localFont({
  src: "../fonts/Excalifont-Regular.woff2",
  variable: "--font-excalifont",
  weight: "400",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  manifest: "/site.webmanifest",
  icons: {
    apple: "/apple-touch-icon.png",
    icon: [
      { url: "/drawsy-mark.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
  },
  title: {
    default: seoConfig.defaultTitle,
    template: seoConfig.titleTemplate,
  },
  description: seoConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fustat.variable} ${geist.variable} ${excalifont.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex h-full min-h-full flex-col font-sans">
        <RevealRoot />
        <SmoothScroll />
        <HashScrollRoot />
        {children}
        <SiteIntro />
      </body>
    </html>
  );
}
