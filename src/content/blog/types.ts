import type { ContentSection } from "@/content/utils";

export type BlogRelatedPage = {
  title: string;
  description: string;
  href: string;
};

export type BlogFaq = {
  question: string;
  answer: string;
};

export type BlogCta = {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  /** Shorter title for <title> / social when needed */
  seoTitle?: string;
  description: string;
  /** Short key-answer block for humans + generative search clarity */
  tldr?: string;
  publishedAt: string;
  updatedAt: string;
  authorSlug: string;
  /** Optional reviewer credit shown under byline */
  reviewedBy?: string;
  category: string;
  tags: string[];
  keywords: string[];
  /** Optimized hero for page (prefer .webp) */
  hero: string;
  heroAlt: string;
  /** Optional larger/social asset (jpg/png) */
  ogImage?: string;
  readingTimeMinutes: number;
  /** Pin to featured slot on /blog */
  featured?: boolean;
  sections: ContentSection[];
  faqs?: BlogFaq[];
  cta?: BlogCta;
  relatedSlugs: string[];
  relatedPages?: BlogRelatedPage[];
  markdown: string;
};

export type BlogGeoInput = {
  slug: string;
  path: string;
  mdPath: string;
  title: string;
  summary: string;
  section: "Resources";
  priority: 0.7;
  changeFrequency: "monthly";
  lastModified: string;
  markdown: string;
};
