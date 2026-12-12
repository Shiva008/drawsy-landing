import { getAuthor } from "@/content/authors";
import { getAllPosts } from "@/content/blog";
import { siteConfig } from "@/config/site";
import { cdata, escapeXml } from "@/lib/xml";

export const dynamic = "force-static";
export const revalidate = 3600;

export function GET() {
  const posts = getAllPosts();
  const items = posts
    .map((post) => {
      const author = getAuthor(post.authorSlug);
      const url = `${siteConfig.url}/blog/${post.slug}`;
      const pubDate = new Date(post.publishedAt).toUTCString();

      return `
    <item>
      <title>${cdata(post.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${cdata(post.description)}</description>
      <dc:creator>${escapeXml(author?.name ?? "Drawsy AI Team")}</dc:creator>
      <category>${cdata(post.category)}</category>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Drawsy AI Blog</title>
    <link>${escapeXml(`${siteConfig.url}/blog`)}</link>
    <description>Guides on AI workspaces, canvases, context engineering, and visual software workflows.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date(Math.max(...posts.map(post => Date.parse(post.updatedAt)))).toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;

  return new Response(xml.trim(), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
