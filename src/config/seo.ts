import { siteConfig } from "./site";

export const seoConfig = {
  titleTemplate: `%s | ${siteConfig.name}`,

  defaultTitle: `${siteConfig.name} | AI Diagram Maker and Collaborative Canvas`,

  description:
    "Turn prompts and connected information into editable diagrams, flowcharts and mind maps with Drawsy AI. Refine your work with teammates on a shared canvas.",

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
