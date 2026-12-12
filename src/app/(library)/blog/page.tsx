import { StoryFilter } from "@/components/blog/StoryFilter";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/content/blog";
import { absolute } from "@/lib/library";

const title = "Drawsy AI Blog";
const description = "Field notes and guides on AI agents, software architecture and visual collaboration.";
const featured = blogPosts.find(post => post.featured) ?? blogPosts[0];
export const metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
  openGraph: { title, description, url: "/blog", images: [featured.ogImage ?? featured.hero] },
};

export default function Blog() {
  const schema = {
    "@context": "https://schema.org", "@type": "Blog", name: title, url: absolute("/blog"),
    blogPost: blogPosts.map(post => ({ "@type": "BlogPosting", headline: post.title,
      url: absolute("/blog/" + post.slug), datePublished: post.publishedAt })),
  };
  return <div className="journal">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g,"\\u003c") }} />
    <header><h1>Drawsy AI <span>Blog</span></h1><p>{description}</p></header>
    <StoryFilter stories={[featured, ...blogPosts.filter(post => post !== featured)].map((post, i) => ({
        category: post.category, card:
        <Link key={post.slug} className="story" href={"/blog/" + post.slug}>
          <div className="cover"><Image fill priority={i === 0} src={post.hero} alt={post.heroAlt}
            sizes="(max-width: 760px) 94vw, (max-width: 1200px) 48vw, 600px" /></div>
          <div>
            <p className="kicker">{post.category} · {post.readingTimeMinutes} min read</p>
            <h2>{post.title}</h2>
            <p>{post.description}</p>
            <span>Read article →</span>
          </div>
        </Link>,
      }))} />
  </div>;
}
