import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/** Public pages only. Auth, billing, and profile stay out. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/pricing", "/companion"].map((path) => ({
    url: path === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${path}`,
  }));
}
