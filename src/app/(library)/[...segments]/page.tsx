import { notFound } from "next/navigation";
import Link from "next/link";
import { Markdown } from "@/components/blog/Markdown";
import pages from "@/content/pages/index.json";
import { blogPosts } from "@/content/blog";
import { absolute, markdown } from "@/lib/library";
import { siteConfig } from "@/config/site";
import { socialImage } from "@/config/seo";

type Props = { params: Promise<{ segments: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return pages.map(page => ({ segments: page.path.slice(1).split("/") }));
}
async function lookup({ params }: Props) {
  const path = "/" + (await params).segments.join("/");
  return pages.find(page => page.path === path) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const { title, summary: description, path } = await lookup(props);
  return { title: title.includes(siteConfig.name) ? { absolute: title } : title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [socialImage] } };
}
export default async function Guide(props: Props) {
  const page = await lookup(props);
  const posts = blogPosts.filter(post => page.path === "/authors/" + post.authorSlug);
  const schema = {
    "@context": "https://schema.org",
    "@type": page.path === "/about" ? "AboutPage" : "WebPage",
    url: absolute(page.path),
    name: page.title,
    description: page.summary,
    isPartOf: { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
    dateModified: "lastModified" in page ? page.lastModified : undefined,
  };
  return <article className="reading">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <Link className="kicker" href={page.path === "/resources" ? "/blog" : "/resources"}>
      {page.path === "/resources" ? "Drawsy AI Blog" : "Resources"}
    </Link>
    <div className="prose"><Markdown>{await markdown(page.path)}</Markdown></div>
    {posts.length > 0 && <div className="prose"><h2>Articles</h2>
      {posts.map(post => <p key={post.slug}><Link href={"/blog/" + post.slug}>{post.title}</Link></p>)}</div>}
  </article>;
}
