import Image from "next/image";
import Link from "next/link";
import { StoryFilter } from "@/components/blog/StoryFilter";
import { StoryGlobe } from "@/components/blog/StoryGlobe";
import { blogPosts } from "@/content/blog";
import { getAuthor } from "@/content/authors";
import { absolute } from "@/lib/library";
import "./journal.css";

const title = "Drawsy AI Blog";
const description = "Field notes and guides on AI agents, software architecture and visual collaboration.";
const featured = blogPosts.find(post => post.featured) ?? blogPosts[0];
const stories = [featured, ...blogPosts.filter(post => post !== featured)];
const images = [{ url: absolute(featured.ogImage ?? featured.hero), alt: featured.heroAlt }];

export const metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml", "text/markdown": "/blog.md" } },
  openGraph: { title, description, url: "/blog", images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function Blog() {
  const schema = {
    "@context": "https://schema.org", "@type": "Blog", name: title, description, url: absolute("/blog"),
    blogPost: stories.map(post => ({
      "@type": "BlogPosting", headline: post.title, description: post.description,
      url: absolute("/blog/" + post.slug), datePublished: post.publishedAt, dateModified: post.updatedAt,
      image: absolute(post.ogImage ?? post.hero), articleSection: post.category,
      author: { "@type": "Person", name: getAuthor(post.authorSlug)?.name, url: absolute("/authors/" + post.authorSlug) },
    })),
  };
  return <div className="journal">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g,"\\u003c") }} />
    <StoryGlobe stories={stories.map(({slug, title, coverTitle, hero, category, readingTimeMinutes}) =>
      ({slug, title, coverTitle, hero, category, readingTimeMinutes}))} />
    <StoryFilter stories={stories.map(post => ({
      category: post.category, title: post.title, description: post.description, minutes: post.readingTimeMinutes,
      card: <Link key={post.slug} className="story" href={"/blog/" + post.slug}>
        <Image width={1200} height={630} src={post.hero} alt={post.heroAlt} />
        <small>{post.category} · {post.readingTimeMinutes} min read</small>
        <h3>{post.title}</h3>
      </Link>,
    }))} />
  </div>;
}
