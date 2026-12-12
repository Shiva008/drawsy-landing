import { brand } from "./brand";
import { siteConfig } from "./site";

export const seoConfig = {
  titleTemplate: `%s | ${siteConfig.name}`,

  defaultTitle: `${siteConfig.name} | ${brand.tagline}`,

  description: `${brand.definition} ${brand.supportingCopy}`,

  keywords: [
    "Drawsy AI",
    "AI-native visual workspace",
    "AI canvas",
    "AI visualisation",
    "AI visualization",
  ],
} as const;
const assetOrigin = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : siteConfig.url;

export const assetUrl = (path: string) => new URL(path, assetOrigin).href;

export const socialImage = {
  url: assetUrl("/preview_drawsy.png"),
  width: 2828,
  height: 1684,
  alt: "Drawsy AI canvas with tools for sketching, diagrams and collaboration",
};
