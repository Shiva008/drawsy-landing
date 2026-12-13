import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const base = process.env.SITE_TEST_ORIGIN || "http://localhost:3127";
const preview = new URL(base).hostname.endsWith(".vercel.app");
const pages = JSON.parse(await readFile(new URL("../src/content/pages/index.json", import.meta.url)));
async function read(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, 200, path);
  // Text mirrors are readable but only their HTML originals should be indexed.
  const mirror = path.endsWith(".md") || ["/llms.txt", "/llms-full.txt"].includes(path);
  assert.equal(/\bnoindex\b/i.test(response.headers.get("x-robots-tag") ?? ""), preview || mirror, path);
  return response.text();
}
const sitemap = await read("/sitemap.xml");
const robots = await read("/robots.txt");
assert.match(robots, /User-Agent: \*\s+Allow: \/\s/i);
assert.match(robots, /Sitemap: https:\/\/app\.drawsyai\.com\/sitemap\.xml/);
assert.ok((await read("/llms-full.txt")).length > 1000);
const companionGuide = await read("/companion.md");
assert.match(companionGuide, /Drawsy AI Companion/);
assert.match(companionGuide, /Claude Code.*Antigravity.*DeepSeek Harness.*OpenCode/);
assert.match(companionGuide, /Cloud Workspace.*Grok Build.*Cursor/);
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname);
assert.equal(paths.length, new Set(paths).size);
const posts = paths.filter(path => path.startsWith("/blog/"));
const modified = new Map([...sitemap.matchAll(/<url>(.*?)<\/url>/gs)].map(([, block]) => [
  new URL(block.match(/<loc>(.*?)<\/loc>/)[1]).pathname,
  block.match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
]));
const latest = Math.max(...posts.map(path => Date.parse(modified.get(path))));
for (const path of paths) {
  const value = modified.get(path);
  assert.match(value ?? "", /^\d{4}-\d{2}-\d{2}(?:T[\d:.]+Z)?$/, path);
  assert.ok(Date.parse(value) <= Date.now(), path);
  assert.equal(new Date(value).toISOString().slice(0, 10), value.slice(0, 10), path);
}
assert.ok(Number.isFinite(latest) && latest <= Date.now());
assert.equal(Date.parse(modified.get("/blog")), latest);
for (const page of pages) {
  assert.equal(modified.get(page.path), page.lastModified);
}
// These are published permalinks. Renaming a headline must never rename a route.
for (const slug of [
  "from-architecture-diagram-to-running-software", "why-we-built-draw-md",
  "ai-workspace-context-canvas-agents", "local-ai-coding-agent-ai-canvas",
  "context-engineering-for-ai-agents",
]) assert.ok(posts.includes("/blog/" + slug), slug);
const blogTitles = new Set();
const blogDescriptions = new Set();
assert.ok(posts.length >= 5);
const rss = await read("/blog/rss.xml");
assert.equal(Date.parse(rss.match(/<lastBuildDate>(.*?)<\/lastBuildDate>/)[1]), Math.floor(latest / 1000) * 1000);
const llms = await read("/llms.txt");
assert.equal((rss.match(/<item>/g) || []).length, posts.length);
for (const path of ["/", "/pricing", "/companion", "/blog", ...pages.map(page => page.path)]) {
  assert.ok(paths.includes(path), path);
}
for (const path of paths) {
  assert.doesNotMatch(path, /^\/(login|signup|billing|profile|checkout|api)(\/|$)/);
  const html = await read(path);
  assert.doesNotMatch(html, /<title>[^<]*Drawsy AI[^<]*Drawsy AI[^<]*<\/title>/i, path);
  assert.match(html, /<title>[^<]+<\/title>/, path);
  assert.match(html, /name="description" content="[^"]+"/, path);
  assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/, path);
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)];
  assert.ok(schemas.length, path);
  for (const [,schema] of schemas) JSON.parse(schema);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path);
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(canonical, path);
  assert.equal(new URL(canonical).href, "https://app.drawsyai.com" + path);
  if (pages.some(page => page.path === path)) {
    assert.ok(schemas.some(([, value]) => JSON.parse(value).dateModified === modified.get(path)), path);
  }
  const md = (path === "/" ? "/index" : path) + ".md";
  assert.ok(llms.includes(md), md);
  const markdown = await read(md);
  assert.match(markdown, /^# /, path);
  if (path === "/blog" || posts.includes(path)) {
    const title = html.match(/<title>(.*?)<\/title>/)[1];
    const description = html.match(/name="description" content="([^"]+)"/)[1];
    assert.ok(!blogTitles.has(title) && !blogDescriptions.has(description), path);
    blogTitles.add(title);
    blogDescriptions.add(description);
    assert.equal(canonical, "https://app.drawsyai.com" + path);
  }
  if (path === "/blog") {
    const archive = html.split('id="archive"')[1]?.split("</section>")[0];
    for (const post of posts) assert.ok(archive?.includes('href="' + post + '"'), post);
    assert.equal((archive.match(/<img [^>]*alt="[^"]+"/g) || []).length, posts.length);
  }
  if (posts.includes(path)) {
    const article = schemas.flatMap(([,value]) => JSON.parse(value)["@graph"] ?? [])
      .find(item => item["@type"] === "BlogPosting");
    assert.equal(article.mainEntityOfPage, canonical);
    assert.equal(Date.parse(article.dateModified), Date.parse(modified.get(path)), path);
    assert.ok(Date.parse(article.datePublished) <= Date.parse(article.dateModified), path);
    assert.ok(markdown.startsWith("# " + article.headline + "\n\n> "), path);
    assert.ok(rss.includes(article.headline), path);
    assert.ok(rss.includes(canonical), path);
    assert.ok(html.includes("BlogPosting"), path);
  }
}
for (const [,image] of sitemap.matchAll(/<image:loc>(.*?)<\/image:loc>/g)) {
  const response = await fetch(new URL(new URL(image).pathname, base), { method: "HEAD" });
  assert.equal(response.status, 200, image);
  assert.match(response.headers.get("content-type"), /^image\//);
}
console.log("Verified", paths.length, "public pages and their Markdown versions,", posts.length, "articles, RSS and sitemap images.");
