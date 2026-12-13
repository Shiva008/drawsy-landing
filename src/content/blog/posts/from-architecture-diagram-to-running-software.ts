import {
  canvasLink,
  sectionsToMarkdown,
  type ContentSection,
} from "@/content/utils";
import type { BlogPost } from "../types";

const slug = "from-architecture-diagram-to-running-software";
const title = "From Architecture Diagram to Running Software";
const description =
  "Explore how architecture, project context, AI coding agents, and a visual workspace can connect the path from system design to working software.";

const tldr =
  "An architecture diagram shouldn't have to be the final artifact. On Drawsy AI it can become part of the context an AI coding agent uses to build and iterate — understand, map, design, contextualize, then agent → build → run → live preview — without claiming diagrams auto-generate production apps.";

const sections: ContentSection[] = [
  {
    id: "old-workflow",
    heading: "The gap between the diagram and the IDE",
    body: [
      "Most architecture work still ends the same way:",
    ],
    pre: [
      `Architecture diagram
        ↓
Developer opens IDE
        ↓
Architecture lives somewhere else
        ↓
Code lives somewhere else
        ↓
AI agent sees mostly the repository
        ↓
Context gets reconstructed manually`,
    ],
  },
  {
    id: "shorten-the-gap",
    heading: "We wanted to shorten that gap",
    level: 3,
    body: [
      "The diagram was rarely useless. It was just disconnected. By the time someone asked a coding agent to implement a change, the architectural intent had to be rebuilt from memory, chats, and whatever files happened to be open.",
      "We wanted a workflow where the map of the system could stay visible while the software got built — then come back onto the same board as a running preview so you can compare design with reality.",
      "That is the Drawsy AI story below. The repository-side bridge for keeping architecture next to code is [Why We Built DRAW.md](/blog/why-we-built-draw-md). This article is what happens when you connect the full loop.",
    ],
    pre: [
      `UNDERSTAND
    ↓
MAP
    ↓
DESIGN
    ↓
CONTEXTUALIZE
    ↓
AGENT
    ↓
BUILD
    ↓
RUN
    ↓
LIVE PREVIEW`,
    ],
  },
  {
    id: "understand",
    heading: "1. Understand the system",
    body: [
      "Start with what already exists — not with a blank prompt to generate an app.",
      "On an [AI workspace for developers](/use-cases/developers), that usually means bringing the project into view before anyone draws a new box:",
    ],
    pre: [
      `Repository
+
Documentation
+
Existing architecture
+
Project decisions`,
    ],
    bullets: [
      "What services already exist?",
      "Where are the hard boundaries?",
      "Which decisions are already locked in?",
      "What context is missing before a change is safe?",
    ],
  },
  {
    id: "understand-goal",
    heading: "Understanding first — generating later",
    level: 3,
    body: [
      "The goal in this step is not immediately to generate code. It is to understand the system well enough that later agent work has something real to stand on.",
      "That selection problem — what information should be in scope, and what should stay out — is [context engineering](/context-engineering) in practice.",
    ],
  },
  {
    id: "map",
    heading: "2. Map the system on the canvas",
    body: [
      "Once you have sources, put the system where humans and agents can both see it: on an [AI canvas](/ai-canvas).",
      "Map services, dependencies, data flows, boundaries, components, and open questions. Leave the unknowns visible instead of pretending the diagram is finished.",
    ],
    image: {
      src: "/assets/auth-canvas.png",
      alt: "Drawsy AI canvas mapping idea, context, AI agent, plan, and build on an editable board",
    },
    bullets: [
      "Services and components as editable nodes",
      "Dependencies and data flows you can rearrange",
      "Boundaries and open questions kept on the same board",
      "The diagram isn’t a screenshot — it’s an editable representation of the project",
    ],
  },
  {
    id: "design",
    heading: "3. Design what should change",
    body: [
      "Current-state maps are useful. Change still needs a proposed state.",
    ],
    pre: [
      `Current system
      ↓
Identify constraint
      ↓
Explore alternatives
      ↓
Proposed architecture`,
    ],
  },
  {
    id: "design-responsibility",
    heading: "AI explores. Humans decide.",
    level: 3,
    body: [
      "AI can help explore options, surface missing edges, and structure incomplete designs. The developer or team remains responsible for the architectural decision.",
      "That standard matters. On Drawsy AI, architecture work is assisted — not abdicated. The fuller product surface for this job is [AI System Architecture Tool](/use-cases/system-architecture).",
    ],
  },
  {
    id: "contextualize",
    heading: "4. Give the agent the context behind the design",
    body: [
      "A diagram alone is still thin context. The useful unit is project context: the canvas plus the repository, requirements, architecture decisions, and relevant documents you authorize.",
    ],
    pre: [
      `Canvas
+
Repository
+
Requirements
+
Architecture
+
Relevant documents
+
Decisions
        ↓
Project context`,
    ],
    image: {
      src: "/assets/give-context.png",
      alt: "Connected project sources feeding into AI context on Drawsy AI",
    },
  },
  {
    id: "contextualize-framing",
    heading: "Frame the task inside the architecture",
    level: 3,
    body: [
      "Instead of asking an agent to implement “add notifications,” the task can be framed inside the architecture and project context that explain where that functionality belongs — which service owns it, what it depends on, and what must not change.",
      "That is the bridge to [context engineering](/context-engineering) and [connected context](/connected-context): selected sources become usable workspace context, not a dump of everything the model can reach.",
      "Drawsy AI can provide selected project context to supported AI workflows. It does not claim to understand your entire codebase automatically.",
    ],
  },
  {
    id: "agent",
    heading: "5. Let the coding agent work from that context",
    body: [
      "With architecture and project context on the board, a coding agent can plan against something richer than a one-line prompt.",
      "In practice that often means a local development workflow — for example Codex CLI or OpenCode — with [Drawsy AI Companion](/companion) connecting your canvas to the agent on your machine. This article is the workflow, not a Companion landing page.",
    ],
    pre: [
      `Architecture
      +
Context
      ↓
Coding agent
      ↓
Plan
      ↓
Read
      ↓
Change
      ↓
Verify`,
    ],
  },
  {
    id: "agent-definition",
    heading: "What the agent is doing",
    level: 3,
    body: [
      "A capable agent may inspect structure, read relevant files, propose a plan, modify code, and verify with tools available in its environment. For the category definition, see [What are AI coding agents?](/ai-coding-agents). For the local canvas + agent setup, see [How to Use a Local AI Coding Agent with an AI Canvas](/blog/local-ai-coding-agent-ai-canvas).",
    ],
  },
  {
    id: "build",
    heading: "6. Turn the architecture into implementation",
    body: [
      "This is where the workflow diverges from a normal architecture write-up.",
    ],
    pre: [
      `Architecture decision
        ↓
Agent task
        ↓
Code changes
        ↓
Tests / verification`,
    ],
  },
  {
    id: "build-credible",
    heading: "Incremental implementation — not diagram-to-app magic",
    level: 3,
    body: [
      "The goal isn’t “generate an entire application from a diagram.”",
      "Architecture becomes one of the artifacts that informs incremental implementation. Architecture and project context can inform coding-agent workflows that produce and iterate on code — they do not automatically turn diagrams into production software.",
      "That distinction is the difference between a credible developer tool and a brochure claim.",
    ],
  },
  {
    id: "run",
    heading: "7. Run the software",
    body: [
      "Implementation without a running surface still leaves a gap. The Drawsy AI loop continues:",
    ],
    pre: [
      `Code
 ↓
Run project
 ↓
Expose running application
 ↓
Bring preview into canvas`,
    ],
    image: {
      src: "/assets/hero-canvas-preview.webp",
      alt: "Drawsy AI canvas with architecture diagram and live app output side by side",
    },
  },
  {
    id: "run-detail",
    heading: "Preview as a canvas element",
    level: 3,
    body: [
      "A running project can be surfaced as an interactive canvas element — so the preview sits beside the architecture that was supposed to describe it, not in a separate browser tab you forget to reconcile.",
    ],
  },
  {
    id: "live-preview",
    heading: "8. Compare the architecture with what you built",
    body: [
      "This is the payoff. The canvas becomes a feedback surface:",
    ],
    pre: [
      `Architecture
      ↕
Implementation
      ↕
Live software`,
    ],
    bullets: [
      "Does the implementation match the design?",
      "What changed while we built?",
      "What dependency is missing?",
      "Where did the architecture evolve?",
      "What should be documented back into the project — including DRAW.md?",
    ],
  },
  {
    id: "live-preview-payoff",
    heading: "Design meeting reality",
    level: 3,
    body: [
      "When architecture, implementation, and live software share one board, you stop treating the diagram as a kickoff artifact. It becomes part of an ongoing visual development workflow — closer to architecture-driven development without pretending the diagram is the product.",
    ],
  },
  {
    id: "what-we-learned",
    heading: "What we learned building this workflow",
    body: [
      "A few lessons from building toward this loop:",
    ],
    bullets: [
      "**Architecture is context, not decoration.** If the map never reaches the agent or the preview, it was mostly theater.",
      "**More context isn’t automatically better.** Irrelevant or stale sources make agent work worse. Selection matters — see [context engineering](/context-engineering).",
      "**AI needs boundaries.** Scope the workspace, the files, and the decision the human still owns.",
      "**The diagram shouldn’t be disconnected from implementation.** That is why DRAW.md and the canvas exist as a bridge, not a gallery.",
      "**Agents still need verification.** Plan → change → test remains the loop; the canvas doesn’t remove it.",
      "**The human remains responsible for architectural decisions.** AI can explore; teams decide.",
    ],
  },
  {
    id: "what-this-is-not",
    heading: "What this workflow is not claiming",
    body: [
      "A few lines we refuse to blur:",
    ],
    bullets: [
      "Drawsy AI does not “understand your entire codebase” by default — it works from selected project context you bring into the workspace.",
      "AI does not automatically turn diagrams into production software.",
      "Architecture still complements Git, docs, and your IDE — it does not replace them.",
    ],
  },
  {
    id: "where-to-go",
    heading: "Where to go next",
    body: [
      "If you want the architecture product surface: [AI System Architecture Tool](/use-cases/system-architecture).",
      "If you want the developer workspace story: [AI Workspace for Developers](/use-cases/developers).",
      "If you want the agent category: [AI Coding Agents](/ai-coding-agents).",
      "If you want the repository bridge: [Why We Built DRAW.md](/blog/why-we-built-draw-md).",
      "If you want to try the loop: open the canvas and start from a real project, not a blank pitch deck.",
    ],
  },
];

const faqs = [
  {
    question: "Can an architecture diagram become working software?",
    answer:
      "Not by magic. On Drawsy AI, architecture and project context can inform coding-agent workflows that produce and iterate on implementation — then a live preview can sit back on the canvas so you compare design with reality.",
  },
  {
    question: "Does Drawsy AI generate entire apps from diagrams?",
    answer:
      "No. The credible path is incremental: understand, map, design, contextualize, then let agents implement changes with verification. Architecture informs the work; it does not replace engineering judgment.",
  },
  {
    question: "How do AI coding agents fit this workflow?",
    answer:
      "Agents plan, read, change, and verify against selected project context — including architecture on the canvas. Local agents such as Codex CLI or OpenCode can connect through Drawsy AI Companion.",
  },
  {
    question: "What is live preview on the canvas?",
    answer:
      "After you run the project, a running application can be brought onto the Drawsy AI canvas as an interactive element so architecture and live software sit side by side.",
  },
  {
    question: "How is this different from the DRAW.md article?",
    answer:
      "DRAW.md explains the repository ↔ canvas bridge for keeping architecture close to the code. This article walks the full Understand → Live preview workflow those pieces enable.",
  },
];

const faqMarkdown = [
  "## Frequently asked questions",
  "",
  ...faqs.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
].join("\n");

export const fromArchitectureDiagramToRunningSoftwarePost: BlogPost = {
  slug,
  title,
  seoTitle: "From Architecture Diagram to Running Software",
  description,
  tldr,
  publishedAt: "2026-08-27T14:00:00.000Z",
  updatedAt: "2026-08-27T14:00:00.000Z",
  authorSlug: "shivam-nimbalkar",
  reviewedBy: "Drawsy AI engineering team",
  category: "Architecture",
  tags: [
    "Architecture",
    "AI Coding Agents",
    "Developer Workflow",
    "Visual Development",
    "Context Engineering",
    "AI Workspace",
  ],
  keywords: [
    "architecture diagram to code",
    "architecture to implementation",
    "AI system architecture workflow",
    "AI coding agents",
    "architecture-driven development",
    "visual development workflow",
    "AI-assisted software development",
    "architecture to running software",
    "Drawsy AI architecture workflow",
    "from architecture diagram to software",
  ],
  coverTitle: "Sketch to code",
  hero: "/blog/from-architecture-diagram-to-running-software-cover.svg",
  ogImage: "/blog/from-architecture-diagram-to-running-software-cover.png",
  heroAlt: "A continuous line builds a cube, connecting an architecture sketch to working software.",
  readingTimeMinutes: 12,
  featured: true,
  sections,
  faqs,
  cta: {
    title: "Try the architecture → software loop",
    description:
      "Map a real system on Drawsy AI, give agents selected project context, and bring a running preview back onto the canvas.",
    primaryLabel: "Start building free",
    primaryHref: canvasLink,
    secondaryLabel: "AI System Architecture Tool",
    secondaryHref: "/use-cases/system-architecture",
  },
  relatedSlugs: [
    "why-we-built-draw-md",
    "local-ai-coding-agent-ai-canvas",
    "context-engineering-for-ai-agents",
  ],
  relatedPages: [
    {
      title: "AI System Architecture Tool",
      description: "Architecture with project context, agents, and previews.",
      href: "/use-cases/system-architecture",
    },
    {
      title: "AI Workspace for Developers",
      description: "Repository context, Companion, and coding agents on one canvas.",
      href: "/use-cases/developers",
    },
    {
      title: "AI Coding Agents",
      description: "How coding agents plan, use tools, and verify work.",
      href: "/ai-coding-agents",
    },
    {
      title: "Context Engineering",
      description: "How to select and structure useful agent context.",
      href: "/context-engineering",
    },
    {
      title: "Connected Context",
      description: "Where project sources come from on the workspace.",
      href: "/connected-context",
    },
    {
      title: "AI Canvas",
      description: "The visual surface for maps, decisions, and previews.",
      href: "/ai-canvas",
    },
    {
      title: "Why We Built DRAW.md",
      description: "Keeping architecture close to the code.",
      href: "/blog/why-we-built-draw-md",
    },
  ],
  markdown: sectionsToMarkdown(title, description, sections, [
    `> **TL;DR:** ${tldr}`,
    "",
    faqMarkdown,
    "## Related reading",
    "",
    "- [/use-cases/system-architecture](/use-cases/system-architecture)",
    "- [/use-cases/developers](/use-cases/developers)",
    "- [/ai-coding-agents](/ai-coding-agents)",
    "- [/context-engineering](/context-engineering)",
    "- [/connected-context](/connected-context)",
    "- [/ai-canvas](/ai-canvas)",
    "- [/blog/why-we-built-draw-md](/blog/why-we-built-draw-md)",
    `- Start on the canvas: ${canvasLink}`,
  ].join("\n")),
};
