# Drawsy AI landing page audit

12 December 2026 · Local production build · Homepage and its public links

## Results

| Lighthouse metric | Mobile baseline | Mobile after | Desktop after |
| --- | ---: | ---: | ---: |
| Performance | 51 | 65 | 95 |
| Accessibility | 96 | 100 | 100 |
| Best practices | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 |
| Transferred | 2,236 KiB | 626 KiB | 576 KiB |
| First contentful paint | 1.4 s | 1.4 s | 0.3 s |
| Largest contentful paint | 4.2 s | 4.2 s | 0.9 s |
| Total blocking time | 2,750 ms | 860 ms | 150 ms |
| Speed Index | 6.1 s | 3.3 s | 1.3 s |
| Cumulative layout shift | 0 | 0 | 0.001 |

One baseline, three follow-up mobile runs (median per metric, performance range 56–66), one final desktop run. The last CSS change limits the mobile entrance to visitors who allow motion. The Lighthouse runs used standard motion. These are local lab results. Mobile render delay remains high. The largest measured element changed from the clipped ribbon lettering to the hero subtitle. Before further animation changes, profile the startup tasks on a physical midrange phone and compare a session with the splash skipped.

## Checklist

- [x] Baseline the homepage in Chrome with Lighthouse 12.8.2 using its mobile profile.
- [x] Inspect server-rendered HTML with JavaScript disabled. Check the page title, description, canonical URL, one H1, headings, links and JSON-LD.
- [x] Check the URLs advertised in robots.txt and the sitemap. Include only the homepage, Companion and Pricing.
- [x] Check image markup, alt attributes, reserved dimensions, decoding and download sizes.
- [x] Verify internal routes, anchor destinations and the two published legal pages.
- [x] Review accessible names, list semantics, text contrast and animated text.
- [x] Check the ribbon and prompt link on a phone, tablet and desktop.
- [ ] Confirm the deployment that serves the marketing domain, then recheck the public sitemap, canonical URLs, social image and legal links on that deployment.
- [ ] Check Search Console indexing and field performance after release. Run a manual keyboard and screen reader review.

## Changes

The old robots.txt advertised a missing sitemap. The generated sitemap now lists the three public pages. The homepage has a specific title and description, one short product explanation, canonical and social tags, and WebSite and WebApplication structured data. Pricing has a canonical URL. The existing host configuration identifies app.drawsyai.com as the marketing site and drawsyai.com as the workspace.

Two SVGs embedded large PNGs. Their WebP equivalents and the smaller emoji preserve the artwork, with responsive sizes for the browser. The first hero preview now loads eagerly. The ribbon waits to lay out hidden lettering until the reveal starts. The splash runs for 1.75 seconds, starts with the document and accepts early dismissal. The hero begins its entrance underneath it.

The audience cards now use a native list. Card text stays opaque as cards scale. Selected accent colors have stronger contrast. The animated prompt exposes a stable sentence to assistive technology, and its arrow links to the diagram examples. Decorative images use empty alt text when the surrounding control or text already conveys the meaning.

## Release notes

The Vercel project and the configured canonical host currently serve different versions of the site. The Terms and Privacy links use existing pages on the marketing host. Preserve those routes if this project replaces that site. The social image uses the project's production asset host on Vercel and the published brand image for local metadata.

The ribbon honors reduced motion. Its continuous ticker has no independent pause control, as requested. Include this in manual accessibility review. A perfect automated score does not establish full WCAG compliance, search indexing or inclusion in AI answers.
