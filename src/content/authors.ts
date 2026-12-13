export type Author = {
  slug: string;
  name: string;
  role: string;
  bio: string;
  expertise: string[];
  social?: { label: string; href: string }[];
};

export const authors: Author[] = [
  {
    slug: "shivam-nimbalkar",
    name: "Shivam Nimbalkar",
    role: "Founder, Drawsy AI",
    bio: "Founder of Drawsy AI. Building the visual workspace around AI coding agents with local-first development, connected context, and canvas-native workflows for software teams.",
    expertise: [
      "AI coding agents",
      "AI canvas",
      "local-first development",
      "developer workflows",
      "context engineering",
    ],
    social: [
      { label: "X", href: "https://x.com/_shivam008" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/shivam-nimbalkar" },
    ],
  },
  {
    slug: "drawsy-team",
    name: "Drawsy AI Team",
    role: "Product",
    bio: "We build Drawsy AI, a canvas that thinks with you. Visual thinking, connected context, and AI agents in one workspace.",
    expertise: ["AI workspaces", "visual thinking", "connected context", "developer workflows"],
    social: [
      { label: "X", href: "https://x.com/DrawsyAI" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/drawsy-ai" },
    ],
  },
];

export function getAuthor(slug: string) {
  return authors.find((a) => a.slug === slug);
}

export function getAuthorSameAs(slug: string): string[] | undefined {
  const author = getAuthor(slug);
  if (!author?.social?.length) return undefined;
  return author.social.map((link) => link.href);
}
