import { siteConfig } from "@/config/site";

export type ContentSectionImage = {
  src: string;
  alt: string;
};

export type ContentSection = {
  id?: string;
  /** Published fragment links retained when sections are merged. */
  previousIds?: string[];
  heading: string;
  /** Default 2. Use 3 for subsections under an H2. */
  level?: 2 | 3;
  body: string[];
  bullets?: string[];
  /** Product screenshot or diagram for the section. */
  image?: ContentSectionImage;
  /** Monospace diagram / ASCII architecture blocks (not code languages). */
  pre?: string[];
  /** Named visual diagram rendered by BlogDiagrams. */
  diagram?: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
};

export function sectionsToMarkdown(
  title: string,
  shortDefinition: string,
  sections: ContentSection[],
  footer?: string,
): string {
  const parts = [`# ${title}`, "", `> ${shortDefinition}`, ""];

  for (const section of sections) {
    const hashes = section.level === 3 ? "###" : "##";
    parts.push(`${hashes} ${section.heading}`, "");
    for (const paragraph of section.body) {
      parts.push(paragraph, "");
    }
    if (section.image) {
      parts.push(`![${section.image.alt}](${siteConfig.url}${section.image.src})`, "");
    }
    if (section.diagram) {
      parts.push(`*[Visual diagram: ${section.diagram}]*`, "");
    }
    if (section.pre?.length) {
      for (const block of section.pre) {
        const fence = block.includes("```") ? "````" : "```";
        parts.push(fence + "text", block.trimEnd(), fence, "");
      }
    }
    if (section.table) {
      const { headers, rows } = section.table;
      parts.push(`| ${headers.join(" | ")} |`);
      parts.push(`| ${headers.map(() => "---").join(" | ")} |`);
      for (const row of rows) {
        parts.push(`| ${row.join(" | ")} |`);
      }
      parts.push("");
    }
    if (section.bullets?.length) {
      for (const item of section.bullets) {
        parts.push(`- ${item}`);
      }
      parts.push("");
    }
  }

  if (footer) {
    parts.push(footer);
  }

  return parts.join("\n").trim();
}

/** Standard canvas CTA line for markdown bodies. */
export const canvasLink = siteConfig.appUrl;
