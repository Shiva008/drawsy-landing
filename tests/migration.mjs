import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const base = process.env.SITE_TEST_ORIGIN || "http://localhost:3127";
const get = path => fetch(base + path, { redirect: "manual" });
const sitemap = await (await get("/sitemap.xml")).text();
for (const [source, destination] of Object.entries({
  "/price": "/pricing",
  "/plans": "/pricing",
  "/download": "/companion",
  "/blogs": "/blog",
})) {
  const query = "?utm_source=launch&plan=pro2&period=yearly";
  for (const suffix of ["", query]) {
    const response = await get(source + suffix);
    assert.equal(response.status, 308, source);
    assert.equal(new URL(response.headers.get("location"), base).href, base + destination + suffix);
  }
  const final = await get(destination + query);
  assert.equal(final.status, 200, destination);
  const canonical = "https://app.drawsyai.com" + destination;
  assert.ok((await final.text()).includes('rel="canonical" href="' + canonical + '"'), destination);
  assert.ok(sitemap.includes("<loc>" + canonical + "</loc>"), destination);
  assert.ok(!sitemap.includes("<loc>https://app.drawsyai.com" + source + "</loc>"), source);
}
assert.equal((await get("/unknown-landing-route")).status, 404);
for (const [path, target] of Object.entries({
  "/account": "https://drawsyai.com/",
  "/profile": "https://drawsyai.com/",
  "/account/billing": "/billing",
  "/account/billing?from=canvas": "/billing?from=canvas",
  "/billing/handoff?returnTo=%2Fbilling": "/billing?handoff=invalid",
  "/billing/handoff?plan=pro2&period=yearly": "/checkout?billing=invalid&plan=pro2&period=yearly&from=canvas",
  "/billing/start?plan=pro2&period=yearly": "/checkout?billing=start&plan=pro2&period=yearly",
})) {
  const response = await get(path);
  assert.equal(response.status, 307, path);
  assert.equal(new URL(response.headers.get("location"), base).href, new URL(target, base).href, path);
}
for (const [path, target] of Object.entries({
  "/for-developers": "/use-cases/developers",
  "/connectors": "/#connectors",
  "/use-cases.md": "/index.md",
  "/connectors.md": "/index.md",
  "/auth": "/login",
  "/sign-in": "/login",
  "/signin": "/login",
})) {
  const response = await get(path);
  assert.equal(response.status, target === "/login" ? 307 : 308, path);
  assert.equal(new URL(response.headers.get("location"), base).href, base + target);
}
const apple = "/.well-known/apple-developer-merchantid-domain-association";
const file = await get(apple);
assert.equal(file.status, 200);
assert.match(file.headers.get("content-type"), /^text\/plain/);
assert.deepEqual(Buffer.from(await file.arrayBuffer()), await readFile(new URL("../public" + apple, import.meta.url)));
const manifest = await (await get("/site.webmanifest")).json();
for (const path of ["/apple-touch-icon.png", "/og.jpg", "/drawsy-mark.svg", ...manifest.icons.map(icon => icon.src)]) {
  const asset = await get(path);
  assert.equal(asset.status, 200, path);
  assert.match(asset.headers.get("content-type"), /^image\//);
}
for (const path of ["/api/billing/subscription", "/api/billing/catalog?checkout=1"]) {
  const response = await get(path);
  assert.equal(response.status, 401, path);
  assert.match(response.headers.get("cache-control"), /no-store/);
}
const homepage = await (await get("/")).text();
assert.match(homepage, /property="og:image" content="https:\/\/app\.drawsyai\.com\//);
assert.match(homepage, /rel="apple-touch-icon"/);
assert.match(homepage, /name="description" content="Turn ideas/);
const resources = await (await get("/resources")).text();
for (const path of ["/legal", "/pricing", "/changelog", "/terms", "/refund-policy", "/acceptable-use", "/privacy"]) {
  assert.ok(resources.includes('href="' + path + '"'), path);
}
console.log("Verified redirects, Apple Pay, brand files, protected billing endpoints, metadata and policy links.");
