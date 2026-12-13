import {
  canvasLink,
  sectionsToMarkdown,
  type ContentSection,
} from "@/content/utils";
import type { BlogPost } from "../types";

const slug = "why-we-built-draw-md";
const title = "Why We Built DRAW.md: Keeping Architecture Close to the Code";
const description =
  "How Drawsy AI uses DRAW.md to keep architecture next to the repository — a canonical project document that can render into an editable canvas and stay available to AI coding agents.";

const tldr =
  "Architecture diagrams drift when they live outside the repository. DRAW.md is Drawsy AI’s bridge for keeping architecture close to the code: a project document in the repo that can render into editable canvas content and stay available to coding agents working from the same workspace. It complements Git and docs — it does not replace them as source of truth.";

const sections: ContentSection[] = [
  {
    id: "intro",
    heading: "Architecture that lives next to the code — not in a slide deck",
    body: [
      "Most teams invent the same painful pattern eventually:",
      "Someone draws a careful system diagram. It gets exported as a PNG. It lands in a slide, a wiki page, or a shared drive. Months later the code has changed — and the diagram has not.",
      "The diagram was rarely wrong on day one. It became wrong because it stopped living where the system lives.",
      "That is the problem DRAW.md is meant to address inside Drawsy AI: keep architecture close enough to the repository that visual work, project context, and [AI coding agents](/ai-coding-agents) can share the same map.",
      "Drawsy AI is an AI-native visual workspace for developers and teams. DRAW.md is how that workspace stays connected to the code, not floating beside it.",
    ],
  },
  {
    id: "the-drift-problem",
    heading: "The architecture drift problem",
    body: [
      "Traditional workflows quietly split two truths:",
    ],
    pre: [
      `Traditional

Code ──────── Architecture diagram
              ↑
          often drifts`,
    ],
    bullets: [
      "Code changes in pull requests",
      "Architecture explanations change in meetings",
      "Diagrams change — if they change at all — in a separate tool",
      "Agents and new teammates inherit whichever snapshot they find first",
    ],
  },
  {
    id: "why-separate-hurts",
    heading: "Why separated diagrams hurt more in the agent era",
    body: [
      "When humans alone owned implementation, a stale diagram was annoying. With coding agents, it becomes expensive.",
      "An agent that only sees the current file can still miss service boundaries, dependency constraints, and the decisions that explain why the system looks the way it does.",
      "That is a [context engineering](/context-engineering) problem as much as a documentation problem: architecture is part of the information environment the agent needs — if it can find it in a usable form.",
      "A PNG in a slide deck is almost invisible to that loop. A project document next to the code can participate.",
      "This is also why architecture work on Drawsy AI sits on the [AI system architecture](/use-cases/system-architecture) path and the [developer workspace](/use-cases/developers) path — not as a one-off export from a whiteboard session.",
    ],
  },
  {
    id: "what-is-draw-md",
    heading: "What DRAW.md is",
    body: [
      "**DRAW.md is Drawsy AI’s canonical project document for architecture that needs to stay close to the repository.**",
      "It lives with the code as a readable project document. From there, it can render into editable canvas content on a Drawsy AI board — so the visual map is not a dead screenshot of something that used to be true.",
      "Once it is on the canvas, that architecture sits in the same workspace as connectors, decisions, and agent workflows. Coding agents can work from that visual + project layer instead of reconstructing intent from a detached image.",
      "The point is not another markdown format to maintain for its own sake. It is a bridge so architecture does not live outside the project.",
    ],
    bullets: [
      "Architecture stays close to the code that implements it",
      "Canvas content can stay aligned with a readable project document",
      "Agents can work from the same map — not a screenshot in a slide deck",
      "Complements Git and docs; does not replace them as source of truth",
    ],
  },
  {
    id: "the-loop",
    heading: "Repository ↔ DRAW.md ↔ canvas ↔ agent",
    body: [
      "The intended loop is not “generate a prettier diagram.” It is to keep architecture in the middle of the development workspace:",
    ],
    pre: [
      `DRAW.md

Repository
    ↕
 DRAW.md
    ↕
Drawsy AI canvas
    ↕
 AI / Agent`,
    ],
    image: {
      src: "/assets/use-cases/system-architecture.jpg",
      alt: "System architecture on a Drawsy AI canvas — the visual side of a DRAW.md-connected workflow",
    },
  },
  {
    id: "each-hop",
    heading: "What each hop is for",
    level: 3,
    body: [
      "**Repository** — where the system actually changes. Source of truth for implementation stays in Git.",
      "**DRAW.md** — the project-local architecture document that can travel with the repo and render into the canvas.",
      "**Drawsy AI canvas** — the editable visual workspace where services, flows, and decisions stay visible beside connected context.",
      "**AI / agent** — coding agents and workspace AI that can use that shared map when implementing or questioning the design — including local workflows through [Drawsy AI Companion](/companion).",
    ],
  },
  {
    id: "developer-workflow",
    heading: "Where DRAW.md fits in a developer architecture workflow",
    body: [
      "DRAW.md is most useful when architecture is treated as ongoing project work — not a kickoff artifact.",
      "A practical loop looks like this:",
    ],
    bullets: [
      "Map or update the system on the canvas with repository context nearby",
      "Keep the architecture document in the project so it can render back into editable canvas content",
      "Use that shared layer when asking agents to implement, refactor, or explore options",
      "Continue past the diagram into code and previews when the design needs to meet reality",
    ],
  },
  {
    id: "synced-not-magic",
    heading: "Keeping architecture documentation synced with code",
    body: [
      "DRAW.md does not magically rewrite itself every time someone merges a PR. Sync is a workflow problem, not a marketing slogan.",
      "What it changes is the default place architecture lives:",
    ],
    bullets: [
      "Closer to the repository than a slide deck",
      "Renderable into an editable canvas instead of frozen as an image",
      "Available in the same workspace agents already use for implementation context",
    ],
  },
  {
    id: "what-it-is-not",
    heading: "What DRAW.md is not",
    body: [
      "DRAW.md is deliberately not a claim that Drawsy AI replaces your documentation stack or your cloud console.",
    ],
    bullets: [
      "It is not a replacement for Git as source of truth",
      "It is not a replacement for ADRs, RFCs, or product specs when those already work",
      "It is not a replacement for infrastructure-as-code or the AWS console",
      "It is not “architecture as a generated image you cannot edit”",
    ],
  },
  {
    id: "architecture-as-code-adjacent",
    heading: "Architecture as code — adjacent, not identical",
    body: [
      "Teams often talk about “architecture as code” when they want diagrams and decisions versioned next to implementation.",
      "DRAW.md sits in that territory without pretending every architectural decision should become a build artifact. It is architecture documentation that can stay next to the code and become editable canvas geometry — a developer architecture workflow, not a new compile target.",
      "If you want the full system-architecture product story — existing systems, AWS maps, agents, and live previews — that lives on [AI System Architecture Tool](/use-cases/system-architecture). This article owns the DRAW.md rationale.",
    ],
  },
  {
    id: "who-its-for",
    heading: "Who this is for",
    body: [
      "DRAW.md is for teams that already feel the gap between the diagram and the repo:",
    ],
    bullets: [
      "Developers who need architecture to survive past the kickoff meeting",
      "Teams using coding agents that need better project context than a chat paste",
      "Architects who want an editable map that can stay connected to implementation work",
      "Anyone tired of “the real architecture is in someone’s head / last quarter’s deck”",
    ],
  },
  {
    id: "related",
    heading: "Related reading",
    body: [
      "For the architecture product surface, see [AI System Architecture Tool](/use-cases/system-architecture).",
      "For the broader developer workflow, see [AI Workspace for Developers](/use-cases/developers).",
      "For the agent layer, see [AI Coding Agents](/ai-coding-agents).",
      "For how context should be selected and structured, see [Context Engineering](/context-engineering).",
      "For how local agents meet the canvas, see [How to Use a Local AI Coding Agent with an AI Canvas](/blog/local-ai-coding-agent-ai-canvas).",
    ],
  },
];

const faqs = [
  {
    question: "What is DRAW.md?",
    answer:
      "DRAW.md keeps architecture close to the code: a project document in the repository that can render into editable Drawsy AI canvas content and stay available to coding agents working from that workspace.",
  },
  {
    question: "Does DRAW.md replace Git or documentation?",
    answer:
      "No. It complements Git and docs. Implementation source of truth stays in the repository; DRAW.md is a bridge so architecture does not live only as a detached diagram.",
  },
  {
    question: "How does DRAW.md help AI coding agents?",
    answer:
      "Agents need architecture as usable project context, not a PNG in a slide deck. DRAW.md helps keep that map next to the repo and on the same Drawsy AI workspace agents can work from.",
  },
  {
    question: "Is DRAW.md the same as architecture as code?",
    answer:
      "It sits in the same problem space — keeping architecture close to implementation — without claiming every diagram must become a build artifact. It is a readable project document that can become editable canvas content.",
  },
  {
    question: "Where should I read the full architecture product story?",
    answer:
      "Use the AI System Architecture Tool page for existing systems, AWS infrastructure maps, agents, and live previews. This article focuses on why DRAW.md exists.",
  },
];

const faqMarkdown = [
  "## Frequently asked questions",
  "",
  ...faqs.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
].join("\n");

export const whyWeBuiltDrawMdPost: BlogPost = {
  slug,
  title,
  seoTitle: "Why We Built DRAW.md | Architecture Close to Code",
  description,
  tldr,
  publishedAt: "2026-08-27T10:00:00.000Z",
  updatedAt: "2026-08-27T10:00:00.000Z",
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
  readingTimeMinutes: 8,
  featured: false,
  sections,
  faqs,
  cta: {
    title: "Keep architecture on the same workspace as the code",
    description:
      "Map your system on Drawsy AI, keep DRAW.md close to the repository, and give agents a shared project map — not a stale slide.",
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
  markdown: sectionsToMarkdown(title, description, sections, [
    `> **TL;DR:** ${tldr}`,
    "",
    faqMarkdown,
    "## Related reading",
    "",
    "- [/blog/from-architecture-diagram-to-running-software](/blog/from-architecture-diagram-to-running-software)",
    "- [/use-cases/system-architecture](/use-cases/system-architecture)",
    "- [/use-cases/developers](/use-cases/developers)",
    "- [/ai-coding-agents](/ai-coding-agents)",
    "- [/context-engineering](/context-engineering)",
    "- [/blog/local-ai-coding-agent-ai-canvas](/blog/local-ai-coding-agent-ai-canvas)",
    `- Start on the canvas: ${canvasLink}`,
  ].join("\n")),
};
