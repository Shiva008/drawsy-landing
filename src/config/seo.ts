import { siteConfig } from "./site";

export const seoConfig = {
  titleTemplate: `%s | ${siteConfig.name}`,

  defaultTitle: "Drawsy AI | AI Canvas, Visual Workspace & Diagrams",

  description: "Turn ideas, documents and connected context into editable diagrams and visual workflows. Collaborate on an AI canvas with Drawsy AI.",

  keywords: [
    "Drawsy AI",
    "AI-native visual workspace",
    "AI canvas",
    "AI visualisation",
    "AI visualization",
  ],
} as const;
export const assetUrl = (path: string) => new URL(path, siteConfig.url).href;

export const socialImage = {
  url: assetUrl("/preview_drawsy.png"),
  width: 2828,
  height: 1684,
  alt: "Drawsy AI canvas with tools for sketching, diagrams and collaboration",
};
