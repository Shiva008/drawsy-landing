import {
  canvasLink,
  sectionsToMarkdown,
  type ContentSection,
} from "@/content/utils";
import type { BlogPost } from "../types";

const slug = "why-we-built-draw-md";
const title = "Why We Built DRAW.md to Keep Architecture in the Repository";
const description =
  "See a DRAW.md file with a Mermaid diagram, where it belongs in a repository and how to review the map when a worker takes over email delivery.";

const tldr =
  "We built DRAW.md so a developer changing a service can update its architecture map in the same pull request. Drawsy AI renders the project file as an editable canvas. A coding agent working in the repository can read the same map.";

const sections: ContentSection[] = [
  {
    id: "intro",
    previousIds: [
      "the-drift-problem",
      "why-separate-hurts"
    ],
    heading: "The arrow that sends you to the wrong service",
    body: [
      "A stale diagram can send the person debugging an incident straight to the wrong logs. Imagine a support ticket about a missing receipt. The architecture slide shows checkout calling the email provider. The checkout logs show a successful order. You spend twenty minutes looking for a mail request that checkout never made.",
      "In this example, a background worker took over delivery two releases ago. The code review covered the new worker and its tests. The slide lived in another tool, so nobody reviewing the change saw the old arrow.",
      "That’s the problem we wanted to solve. The moment someone moves responsibility from one service to another is also the moment they know exactly how to redraw the connection."
    ]
  },
  {
    id: "what-is-draw-md",
    previousIds: [
      "the-loop",
      "each-hop"
    ],
    heading: "Why put the map in the repository?",
    body: [
      "A file in the repository gives the map a revision. Check out the release you’re investigating and you can inspect the architecture that the team recorded for that version. A link to the latest diagram can’t tell you which version a reviewer saw.",
      "We chose two ways to work with the same document. On the [Drawsy AI canvas](/use-cases/system-architecture), you can follow a path across services and move the pieces around. In the repository, a developer can review the file beside the implementation and point a coding agent to the relevant services.",
      "The shared document gives a reviewer a concrete question to ask. If the worker now owns delivery, why does the map still show checkout sending email?"
    ],
    image: {
      src: "/assets/use-cases/system-architecture.jpg",
      alt: "System architecture on a Drawsy AI canvas, the visual side of a DRAW.md-connected workflow"
    }
  },
  {
    id: "developer-workflow",
    previousIds: [
      "synced-not-magic"
    ],
    heading: "A small change worth reviewing",
    body: [
      "When a worker takes over receipt delivery, replace the arrow from checkout to the email provider in DRAW.md. Show where pending requests wait. The sketch below describes the change in plain language. It isn’t DRAW.md file syntax."
    ],
    pre: [
      "Before\nCheckout → email provider\n\nAfter\nCheckout → orders and pending receipt requests\nPending receipt requests → receipt worker → email provider"
    ]
  },
  {
    id: "draw-md-example",
    heading: "A DRAW.md file you can try",
    body: [
      "Create an empty folder you can open as a project in Drawsy AI. Save the example below as `DRAW.md` directly inside that folder. Drawsy AI looks for a Mermaid diagram inside the Markdown file when you select the project folder. [Mermaid flowcharts](https://mermaid.js.org/syntax/flowchart.html) describe the boxes and arrows in text. Here `LR` sets the direction from left to right.",
      "Select the folder in Drawsy AI and look for the path from Checkout through the outbox and worker to the mail provider. If the diagram is missing, check the filename, the selected folder and the opening and closing backticks around the Mermaid block.",
      "This map follows the receipt request. Checkout saves that request alongside the order in one transaction. The worker reads the pending request later. Changing an arrow in the file won’t change the running service."
    ],
    pre: [
      "# Receipt delivery\n\n```mermaid\nflowchart LR\n  Checkout --> Outbox\n  Outbox --> Worker\n  Worker --> Mail[Mail provider]\n```"
    ]
  },
  {
    id: "what-it-is-not",
    previousIds: [
      "architecture-as-code-adjacent"
    ],
    heading: "What the diagram leaves out",
    body: [
      "Keep the reason for introducing a worker in an [architecture decision record](https://adr.github.io/madr/). That’s where a future maintainer can learn why the team accepted delayed receipts and which alternatives it rejected. DRAW.md shows who does the work today.",
      "The file can drift just like any other document. A drawing of a worker can’t establish that the worker is running. During an incident, match the repository revision to the deployed release, look up a pending receipt and follow its identifier through the worker logs.",
      "For a concrete way to test that handoff, the [architecture tutorial](/blog/from-architecture-diagram-to-running-software) walks through checkout with delivery paused."
    ]
  },
  {
    id: "who-its-for",
    previousIds: [
      "related"
    ],
    heading: "The review rule we’d use",
    body: [
      "Update the map when a change would send a teammate to a different place to investigate a failure. A private helper rename can usually skip that review. Moving a retry from checkout into a worker deserves it.",
      "Review your last pull request for changes in service ownership. Give a teammate the diagram and a symptom, then ask which service they would inspect first. If they choose the wrong one, you’ve found the first arrow to fix."
    ]
  }
];

const faqs = [
  {
    question: "How should we show a service that hasn’t shipped?",
    answer: "Keep the proposal on a separate board or branch. Label its status and link the proposed change so readers can distinguish it from the deployed path."
  },
  {
    question: "What if a coding agent draws a connection I can’t find?",
    answer: "Ask for the call site or configuration that creates the connection. If it cannot be verified, leave it out of the current map and record the open question for review."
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
  updatedAt: "2026-12-17T17:12:30.000Z",
  authorSlug: "shivam-nimbalkar",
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
    title: "Review one service boundary",
    description:
      "Pick a failure your team knows and follow the diagram to the service that handles it.",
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
      description: "Trace a receipt from checkout to a background worker.",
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
