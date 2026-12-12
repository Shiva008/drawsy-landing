import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { assetUrl } from "@/config/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: new URL("/", siteConfig.url).href,
      images: [
        "/create_digrams.png",
        "/watchit_all_together.png",
        "/assets/walkthrough-refine.png",
        "/colaboration.png",
        "/assets/curve-orion.webp",
      ].map(assetUrl),
    },
    {
      url: new URL("/companion", siteConfig.url).href,
      images: [assetUrl("/preview_drawsy.png")],
    },
    { url: new URL("/pricing", siteConfig.url).href },
  ];
}
