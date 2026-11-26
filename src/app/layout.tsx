import type { Metadata } from "next";
import Script from "next/script";
import { Fustat, Geist } from "next/font/google";
import localFont from "next/font/local";
import { HashScrollRoot } from "@/components/motion/HashScrollRoot";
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
        <Script id="site-intro-gate" strategy="beforeInteractive">
          {`try{if(location.pathname==="/"&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("is-site-intro")}catch(e){}`}
        </Script>
        <RevealRoot />
        <HashScrollRoot />
        {children}
      </body>
    </html>
  );
}
