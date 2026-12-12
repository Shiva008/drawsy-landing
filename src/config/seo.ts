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
