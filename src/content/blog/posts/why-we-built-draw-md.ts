import {
  canvasLink,
  sectionsToMarkdown,
  type ContentSection,
} from "@/content/utils";
import type { BlogPost } from "../types";

const slug = "why-we-built-draw-md";
const title = "Why We Built DRAW.md to Keep Architecture in the Repository";
const description =
  "See how DRAW.md keeps architecture alongside code, turns a project document into an editable canvas and gives coding agents a map of your system.";

const tldr =
  "DRAW.md is a project file that stores architecture alongside your code. Drawsy AI can render it as an editable canvas so developers and coding agents can use the same system map. When a service boundary changes, review the map with the code change to keep them aligned.";

const sections: ContentSection[] = [
  {
    id: "intro",
    heading: "Why keep a diagram in the repository?",
    body: [
      "We built DRAW.md so a developer could review an architecture change in the same place as the code. A picture in a slide deck can still explain yesterday’s system long after a developer has changed how it works."
    ]
  },
  {
    id: "the-drift-problem",
    heading: "How does a diagram go stale?",
    level: 3,
    body: [
      "Imagine checkout used to send a receipt directly. A developer moves delivery to a queue and a worker. The old arrow from checkout to email still looks plausible, but it sends anyone investigating a late receipt to the wrong service."
    ]
  },
  {
    id: "why-separate-hurts",
    heading: "Why does the distinction matter to an agent?",
    level: 3,
    body: [
      "A coding agent following the old diagram might suggest changing checkout timeouts. Give it the current map and ask where the worker picks up a pending request. Check its answer against the code."
    ]
  },
  {
    id: "what-is-draw-md",
    heading: "What is DRAW.md?",
    body: [
      "DRAW.md is Drawsy AI’s project document for storing an architecture map alongside code. Drawsy AI can render it as editable canvas content. Developers still have to check that the map describes the version they intend to ship."
    ]
  },
  {
    id: "the-loop",
    heading: "How does the map reach the canvas and the agent?",
    body: [
      "Keep DRAW.md with the project and use the [Drawsy AI architecture canvas](/use-cases/system-architecture) to inspect the relationships visually. Include the relevant part of the map when you give a coding agent its task."
    ],
    pre: [
      "Repository → DRAW.md → editable canvas → selected agent context"
    ],
    image: {
      src: "/assets/use-cases/system-architecture.jpg",
      alt: "System architecture on a Drawsy AI canvas — the visual side of a DRAW.md-connected workflow"
    }
  },
  {
    id: "each-hop",
    heading: "Which source should a reviewer trust?",
    level: 3,
    body: [
      "Use the repository to check implementation, DRAW.md to read the intended relationships and the running system to verify behavior. If those disagree, identify the revision you’re reviewing before changing the map."
    ]
  },
  {
    id: "developer-workflow",
    heading: "What should change in a pull request?",
    body: [
      "For a project that already tracks DRAW.md, review the map whenever a change moves responsibility between services. Here’s a review example for the receipt queue. The labels describe the design and do not specify file syntax.",
      "1. Trace a test order in the current code. Confirm which service sends the receipt.\n2. Replace the direct delivery arrow on the proposed map with a queue and worker. Label who retries a failed delivery.\n3. Review the document change beside the code. Check that every new connection has a corresponding implementation.\n4. Pause the test worker and confirm checkout still completes. If it waits for email, reopen the design review."
    ]
  },
  {
    id: "synced-not-magic",
    heading: "Does DRAW.md update after every merge?",
    level: 3,
    body: [
      "Don’t assume a merge updates the diagram. Assign a reviewer to compare the document with the merged code. If the map still shows direct delivery, correct it before passing it to an agent."
    ]
  },
  {
    id: "what-it-is-not",
    heading: "What belongs outside DRAW.md?",
    body: [
      "Keep long explanations in the team’s decision records. Link the relevant decision from the map when someone may need to know why a connection exists. Keep deployment settings in the project’s infrastructure files."
    ]
  },
  {
    id: "architecture-as-code-adjacent",
    heading: "Is DRAW.md architecture as code?",
    level: 3,
    body: [
      "DRAW.md supports versioning architecture documentation with code. Editing the diagram alone does not provision a queue, start a worker or change what runs in production."
    ]
  },
  {
    id: "who-its-for",
    heading: "When is a separate map worth maintaining?",
    body: [
      "Keep a map when developers regularly need to trace work across services. For a small script with one obvious path, a short project note may explain enough."
    ]
  },
  {
    id: "related",
    heading: "How can you check your current map?",
    body: [
      "Pick one arrow and ask a teammate to show where it runs in the code. If the team is changing that path, follow the [diagram to running software walkthrough](/blog/from-architecture-diagram-to-running-software) to check it in a preview."
    ]
  }
];

const faqs = [
  {
    question: "Should every refactor change DRAW.md?",
    answer: "No. A private function rename may leave the map accurate. Review the document when ownership, dependencies or visible behavior change."
  },
  {
    question: "Can we keep our existing architecture decisions?",
    answer: "Yes. Keep the reasons and alternatives in the original record. A reviewer should be able to follow the link from the map to the decision."
  },
  {
    question: "What if an agent proposes a connection that the code lacks?",
    answer: "Mark it as a proposal and ask for the relevant file or a reproducible trace. Keep the current map accurate until the change is implemented."
  }
];

const faqMarkdown = [
  "## Frequently asked questions",
  "",
  ...faqs.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
].join("\n");

export const whyWeBuiltDrawMdPost: BlogPost = {
  slug,
  title,
  seoTitle: "DRAW.md: Architecture Diagrams in Your Repository",
  description,
  tldr,
  publishedAt: "2026-08-27T10:00:00.000Z",
  updatedAt: "2026-12-13T15:55:00.000Z",
  authorSlug: "shivam-nimbalkar",
  reviewedBy: "Drawsy AI engineering team",
  category: "Architecture",
  tags: [
    "DRAW.md",
    "Architecture",
    "Developer Tools",
    "AI Coding Agents",
    "Context Engineering",
    "AI Workspace",
  ],
  keywords: [
    "DRAW.md",
    "architecture as code",
    "architecture documentation",
    "architecture diagrams in code",
    "developer architecture workflow",
    "AI coding context",
    "keeping architecture documentation synced with code",
    "architecture close to the code",
    "Drawsy AI DRAW.md",
    "system architecture documentation",
  ],
  coverTitle: "Inside DRAW.md",
  hero: "/blog/why-we-built-draw-md-cover.svg",
  ogImage: "/blog/why-we-built-draw-md-cover.png",
  heroAlt: "An orange line forms an open book, representing architecture documentation in DRAW.md.",
  readingTimeMinutes: 4,
  featured: false,
  sections,
  faqs,
  cta: {
    title: "Map a service change",
    description:
      "Compare the current service boundary with the proposed change on a Drawsy AI canvas.",
    primaryLabel: "Start building free",
    primaryHref: canvasLink,
    secondaryLabel: "AI System Architecture Tool",
    secondaryHref: "/use-cases/system-architecture",
  },
  relatedSlugs: [
    "from-architecture-diagram-to-running-software",
    "local-ai-coding-agent-ai-canvas",
    "context-engineering-for-ai-agents",
  ],
  relatedPages: [
    {
      title: "From Architecture Diagram to Running Software",
      description: "The full Understand → Live preview workflow.",
      href: "/blog/from-architecture-diagram-to-running-software",
    },
    {
      title: "AI System Architecture Tool",
      description: "Architecture with project context, AWS maps, DRAW.md, agents, and previews.",
      href: "/use-cases/system-architecture",
    },
    {
      title: "AI Workspace for Developers",
      description: "Repository context, Companion, and coding agents on one canvas.",
      href: "/use-cases/developers",
    },
    {
      title: "AI Coding Agents",
      description: "How coding agents plan, use tools, and work from project context.",
      href: "/ai-coding-agents",
    },
    {
      title: "Context Engineering",
      description: "How to select and structure the context agents actually need.",
      href: "/context-engineering",
    },
    {
      title: "Local AI coding agent + AI canvas",
      description: "How local AI harnesses connect to a visual workspace.",
      href: "/blog/local-ai-coding-agent-ai-canvas",
    },
  ],
  markdown: sectionsToMarkdown(title, tldr, sections, [
    faqMarkdown,
    "## Related reading",
    "",
    "- [From Architecture Diagram to Running Software](/blog/from-architecture-diagram-to-running-software)",
    "- [AI System Architecture Tool](/use-cases/system-architecture)",
    "- [AI Workspace for Developers](/use-cases/developers)",
    "- [AI Coding Agents](/ai-coding-agents)",
    "- [Context Engineering](/context-engineering)",
    "- [Local AI coding agent + AI canvas](/blog/local-ai-coding-agent-ai-canvas)",
    `- Start on the canvas: ${canvasLink}`,
  ].join("\n")),
};
