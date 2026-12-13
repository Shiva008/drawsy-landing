import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const base = process.env.SITE_TEST_ORIGIN || "http://localhost:3127";
const pages = JSON.parse(await readFile(new URL("../src/content/pages/index.json", import.meta.url)));
async function read(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  assert.equal(response.status, 200, path);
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
assert.ok(posts.length >= 5);
const rss = await read("/blog/rss.xml");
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
  assert.equal(new URL(canonical).pathname, path);
  const md = (path === "/" ? "/index" : path) + ".md";
  assert.ok(llms.includes(md), md);
  assert.match(await read(md), /^# /, path);
  if (path === "/blog") {
    const archive = html.split('id="archive"')[1]?.split("</section>")[0];
    for (const post of posts) assert.ok(archive?.includes('href="' + post + '"'), post);
    assert.equal((archive.match(/<img [^>]*alt="[^"]+"/g) || []).length, posts.length);
  }
  if (posts.includes(path)) {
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
