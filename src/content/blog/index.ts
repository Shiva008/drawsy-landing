import { aiWorkspaceContextCanvasAgentsPost } from "./posts/ai-workspace-context-canvas-agents";
import { contextEngineeringForAiAgentsPost } from "./posts/context-engineering-for-ai-agents";
import { fromArchitectureDiagramToRunningSoftwarePost } from "./posts/from-architecture-diagram-to-running-software";
import { localAiCodingAgentAiCanvasPost } from "./posts/local-ai-coding-agent-ai-canvas";
import { whyWeBuiltDrawMdPost } from "./posts/why-we-built-draw-md";
import type { BlogGeoInput, BlogPost } from "./types";

export type { BlogPost, BlogGeoInput } from "./types";

export const blogInfo = {
  title: "Drawsy AI Blog",
  searchTitle: "Drawsy AI Blog | Coding Agents and Software Architecture",
  description: "Learn how to connect local coding agents, choose project context and turn architecture diagrams into code with a shared AI canvas.",
};

/** Only production-ready published posts. */
export const blogPosts: BlogPost[] = [
  fromArchitectureDiagramToRunningSoftwarePost,
  whyWeBuiltDrawMdPost,
  aiWorkspaceContextCanvasAgentsPost,
  localAiCodingAgentAiCanvasPost,
  contextEngineeringForAiAgentsPost,
].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllPosts(): BlogPost[] {
  return blogPosts;
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const post = getPost(slug);
  if (!post) return [];

  const related = post.relatedSlugs
    .map((s) => getPost(s))
    .filter((p): p is BlogPost => Boolean(p));

  if (related.length >= limit) {
    return related.slice(0, limit);
  }

  const seen = new Set([slug, ...related.map((p) => p.slug)]);
  const filler = blogPosts.filter((p) => !seen.has(p.slug));
  return [...related, ...filler].slice(0, limit);
}

export function toBlogGeoPages(): BlogGeoInput[] {
  return blogPosts.map((post) => ({
    slug: post.slug,
    path: `/blog/${post.slug}`,
    mdPath: `/blog/${post.slug}.md`,
    title: post.title,
    summary: post.description,
    section: "Resources" as const,
    priority: 0.7 as const,
    changeFrequency: "monthly" as const,
    lastModified: post.updatedAt.slice(0, 10),
    markdown: post.markdown,
  }));
}
