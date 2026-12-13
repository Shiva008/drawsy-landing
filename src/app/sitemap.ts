import { blogPosts } from "@/content/blog";
import pages from "@/content/pages/index.json";
import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { assetUrl } from "@/config/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: new URL("/", siteConfig.url).href,
      lastModified: "2026-12-13",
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
      lastModified: "2026-12-13",
      images: [assetUrl("/preview_drawsy.png")],
    },
    { url: new URL("/pricing", siteConfig.url).href, lastModified: "2026-12-13" },
    {
      url: new URL("/blog", siteConfig.url).href,
      lastModified: blogPosts.length
        ? new Date(Math.max(...blogPosts.map(post => Date.parse(post.updatedAt))))
        : undefined,
    },
    ...blogPosts.map(post => ({
      url: new URL("/blog/" + post.slug, siteConfig.url).href,
      lastModified: post.updatedAt,
      images: [...new Set([post.hero, ...post.sections.flatMap(section =>
        section.image ? [section.image.src] : [])])].map(assetUrl),
    })),
    ...pages.map(page => ({
      url: new URL(page.path, siteConfig.url).href,
      lastModified: page.lastModified,
    })),
  ];
}
