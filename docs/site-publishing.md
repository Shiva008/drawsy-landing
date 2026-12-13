# Drawsy publishing guide

## Homepage and branding

Edit [brand.ts](../src/config/brand.ts) for the short name, wordmark, tagline, product definition and supporting copy. The homepage shows Drawsy AI, then the tagline and definition. The page title, description and machine-readable homepage also use these fields. Keep the product name and public domains in [site.ts](../src/config/site.ts) consistent with the brand. The workspace is drawsyai.com and the public site is app.drawsyai.com.

## Add an article

1. Copy a post in [posts](../src/content/blog/posts) and give it a unique filename, slug and export name. Keep published slugs stable.
2. Set its title, description, author slug, dates with timezone, category, reading time and image alt text. Add its images under public/blog. Use a compressed cover and a separate social image as needed.
3. Write sections with stable IDs for bookmarked headings. Optional fields support tables, diagrams, FAQs, related pages and calls to action.
4. Import the new export in [the post list](../src/content/blog/index.ts) and add it to blogPosts. Only add posts that should be public. Choose one featured article. Register new authors in [authors.ts](../src/content/authors.ts) and add their public profile to the page directory.
5. Build the site. The index, topic filter, article page, author links, RSS, sitemap and Markdown routes use the same post list.

## Guides and policy pages

Edit the Markdown in [pages](../src/content/pages) and its title, summary and canonical path in [index.json](../src/content/pages/index.json). The filename is the slug plus .md. The library uses that directory to build routes. Link from /resources or a relevant article so readers can find new guides. Review imported policy wording and support addresses before publishing.

## Sitemap dates and previews

When a page's main content, links or structured data change significantly, record the edit date in YYYY-MM-DD format. Use `lastModified` in [the page directory](../src/content/pages/index.json) for guides and policies, and [the sitemap](../src/app/sitemap.ts) for home, pricing and Companion. Keep article timestamps in `updatedAt`. The blog index follows the latest article update. Preserve dates across rebuilds and cosmetic edits.

Vercel aliases under `*.vercel.app` serve an HTTP `X-Robots-Tag: noindex` header. Keep public pages crawlable so crawlers can read the header. The sitemap and canonical links always use `app.drawsyai.com`.

## Release checks

- Run `npm run lint`, `node --experimental-strip-types --test tests/entitlement.test.mjs` with Node 22.13 or later, and `npm run build`.
- Run `npm run start -- -p 3127` and in a second shell run `node tests/public-pages.mjs`. Set SITE_TEST_ORIGIN for another local port.
- Check /blog, /blog/rss.xml, /sitemap.xml, /robots.txt, /llms.txt, /llms-full.txt and a post's .md URL. The XML sitemap lists public HTML only.
- Verify the signed-in account and a Razorpay test-mode subscription across the public site and canvas. A checkout attempt alone never proves paid access. Confirm a test user can reach billing management on the canvas before enabling payments.
