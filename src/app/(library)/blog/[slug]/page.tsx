import { NavArrow } from "@/components/NavArrow";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAuthor, getAuthorSameAs } from "@/content/authors";
import { blogPosts, getPost, getRelatedPosts } from "@/content/blog";
import { BlogDiagram } from "@/components/blog/BlogDiagrams";
import { Markdown } from "@/components/blog/Markdown";
import { absolute } from "@/lib/library";
import { brand } from "@/config/brand";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const post = getPost((await params).slug) ?? notFound();
  const path = "/blog/" + post.slug;
  const preview = {
    title: post.seoTitle ?? post.title, description: post.description,
    images: [{ url: absolute(post.ogImage ?? post.hero), alt: post.heroAlt }],
  };
  return {
    title: preview.title, description: post.description, keywords: post.keywords,
    alternates: { canonical: path, types: { "text/markdown": path + ".md", "application/rss+xml": "/blog/rss.xml" } },
    openGraph: { ...preview, type: "article", url: path, publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt, authors: [absolute("/authors/" + post.authorSlug)], tags: post.tags },
    twitter: { ...preview, card: "summary_large_image" },
  };
}

export default async function Article({ params }: Props) {
  const post = getPost((await params).slug) ?? notFound();
  const author = getAuthor(post.authorSlug) ?? notFound();
  const authorPath = "/authors/" + author.slug;
  const url = absolute("/blog/" + post.slug);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BlogPosting", headline: post.title, description: post.description, mainEntityOfPage: url,
        url, articleSection: post.category, isPartOf: { "@type": "Blog", url: absolute("/blog") },
        datePublished: post.publishedAt, dateModified: post.updatedAt, image: absolute(post.ogImage ?? post.hero),
        author: { "@type": "Person", name: author.name, url: absolute(authorPath), sameAs: getAuthorSameAs(author.slug) },
        publisher: { "@type": "Organization", name: brand.name, url: brand.website } },
      { "@type": "BreadcrumbList", itemListElement: ["Home", "Blog", post.title].map((name, i) => ({
        "@type": "ListItem", position: i + 1, name, item: [absolute("/"), absolute("/blog"), url][i],
      })) },
      ...(post.faqs?.length ? [{ "@type": "FAQPage", mainEntity: post.faqs.map(faq => ({
        "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })) }] : []),
    ],
  };
  const toc = post.sections.map((section, i) => ({ ...section, id: section.id ?? "section-" + (i + 1) }));
  return <article className="reading">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g,"\\u003c") }} />
    <div className="article-nav"><Link href="/blog" className="drawsy-action-light"><NavArrow direction="back" /> Blog</Link>{post.category}</div>
    <h1>{post.title}</h1>
    <p className="byline"><Link href={authorPath}>{author.name}</Link> · <time dateTime={post.publishedAt}>
      {new Date(post.publishedAt).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}</time>
      {post.updatedAt.slice(0, 10) !== post.publishedAt.slice(0, 10) && <> · Updated <time dateTime={post.updatedAt}>
        {new Date(post.updatedAt).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}</time></>}
      {" · "}{post.readingTimeMinutes} min read</p>
    {post.reviewedBy && <p>Reviewed by {post.reviewedBy}</p>}
    <div className="prose">
      <div className="article-answer"><Markdown>{post.tldr ?? post.description}</Markdown></div>
      <Image className="lead-art" loading="eager" src={post.hero} alt={post.heroAlt} width={1200} height={630} sizes="(max-width: 850px) 92vw, 780px" />
      <details><summary>In this article</summary><ol>{toc.filter(item => item.level !== 3).map(item =>
        <li key={item.id}><a href={"#" + item.id}>{item.heading}</a></li>)}</ol></details>
      {toc.map(section => {
        const Heading = section.level === 3 ? "h3" : "h2";
        return <section key={section.id}>
          <Heading id={section.id}>
            {section.previousIds?.map(id => <span key={id} id={id} aria-hidden="true" />)}
            {section.heading}
          </Heading>
          <Markdown>{section.body.join("\n\n")}</Markdown>
          {section.image && <Image src={section.image.src} alt={section.image.alt} width={1200} height={720} sizes="(max-width: 850px) 92vw, 780px" />}
          {section.diagram && <BlogDiagram name={section.diagram} />}
          {section.pre?.map((block, i) => <pre key={i}>{block}</pre>)}
          {section.table && <div className="table-scroll" tabIndex={0}><table>
            <thead><tr>{section.table.headers.map((cell, i) => <th key={i}>{cell}</th>)}</tr></thead>
            <tbody>{section.table.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}><Markdown>{cell}</Markdown></td>)}</tr>)}</tbody>
          </table></div>}
          {section.bullets && <ul>{section.bullets.map((bullet,i) => <li key={i}><Markdown>{bullet}</Markdown></li>)}</ul>}
        </section>;
      })}
      {!!post.faqs?.length && <h2 id="faq">Frequently asked questions</h2>}
      {post.faqs?.map(item => <details key={item.question}><summary>{item.question}</summary><Markdown>{item.answer}</Markdown></details>)}
      {post.cta && <aside><h2>{post.cta.title}</h2><p>{post.cta.description}</p>
        <div className="article-actions">
          <a className="drawsy-action" href={post.cta.primaryHref}>{post.cta.primaryLabel} <NavArrow inline /></a>
          {post.cta.secondaryHref && <a className="drawsy-action-light" href={post.cta.secondaryHref}>{post.cta.secondaryLabel} <NavArrow inline /></a>}
        </div>
      </aside>}
      {!!post.relatedPages?.length && <h2>Explore further</h2>}
      {post.relatedPages?.map(page => <p key={page.href}><Link href={page.href}>{page.title}</Link> · {page.description}</p>)}
      <h2>More from Drawsy AI</h2>
      {getRelatedPosts(post.slug).map(item => <p key={item.slug}><Link href={"/blog/" + item.slug}>{item.title} <NavArrow inline /></Link></p>)}
    </div>
  </article>;
}
