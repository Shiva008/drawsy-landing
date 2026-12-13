import { companionHelp, companionPageMeta } from "./companion/content";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { blogPosts } from "@/content/blog";
import pages from "@/content/pages/index.json";
import { brand } from "@/config/brand";
import { pricingPlans } from "@/lib/pricing";
import { siteConfig } from "@/config/site";

const main = [
  { path: "/", title: brand.name, summary: brand.definition },
  { path: "/pricing", title: "Pricing", summary: "Compare Free, Pro, Pro Cloud and Enterprise." },
  { path: "/companion", title: "Drawsy AI Companion", summary: companionPageMeta.description },
  { path: "/blog", title: "Drawsy AI Blog", summary: "Articles about visual thinking, software architecture and AI agents." },
];

export const entries = [
  ...main,
  ...blogPosts.map(post => ({ path: "/blog/" + post.slug, title: post.title, summary: post.description })),
  ...pages,
];

export const markdownPath = (path: string) => (path === "/" ? "/index" : path) + ".md";
export const absolute = (path: string) => new URL(path, siteConfig.url).href;

export async function markdown(path: string) {
  const page = pages.find(item => item.path === path);
  if (page) return readFile(join(process.cwd(), "src/content/pages", page.slug + ".md"), "utf8");
  const post = blogPosts.find(item => "/blog/" + item.slug === path);
  if (post) return post.markdown;
  const entry = main.find(item => item.path === path);
  if (!entry) throw new Error("Unknown page");
  const content = {
    "/": [brand.tagline, brand.supportingCopy, "[Open the canvas](" + siteConfig.appUrl + ")"],
    "/blog": blogPosts.map(post => "- [" + post.title + "](" + absolute("/blog/" + post.slug) + ")"),
    "/pricing": pricingPlans.map(plan => "## " + plan.name + "\n\n" + (plan.id === "enterprise" ? "Custom pricing" : plan.price.monthly + " monthly, " + plan.price.yearly + " yearly") + "\n\n" + plan.features.map(f => "- " + (typeof f === "string" ? f : f.label)).join("\n")),
    "/companion": [
      "[Installation options](" + absolute("/companion#download") + ")",
      "[Setup guide](" + absolute("/companion#after-install") + ")",
      ...companionHelp.items.map(item => "## " + item.question + "\n\n" + item.answer),
    ],
  };
  return ["# " + entry.title, entry.summary, ...content[path as keyof typeof content]].join("\n\n");
}

export function textResponse(text: string, type = "plain") {
  return new Response(text, { headers: {
    "Content-Type": "text/" + type + "; charset=utf-8",
    "X-Robots-Tag": "noindex",
  }});
}
