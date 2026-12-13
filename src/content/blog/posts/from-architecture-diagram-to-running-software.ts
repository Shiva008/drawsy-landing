import {
  canvasLink,
  sectionsToMarkdown,
  type ContentSection,
} from "@/content/utils";
import type { BlogPost } from "../types";

const slug = "from-architecture-diagram-to-running-software";
const title = "From Architecture Diagram to Running Software with an AI Coding Agent";
const description =
  "Follow a design change from an architecture diagram to a running preview. Scope the agent’s task, review the code and check the result against the design.";

const tldr =
  "Choose one change on the architecture diagram and identify the code it affects. Give the coding agent the relevant files, the design constraints and a way to test the change. Review the diff, run the software and compare its behavior with the diagram before accepting the change.";

const sections: ContentSection[] = [
  {
    id: "old-workflow",
    heading: "What can an architecture diagram tell a coding agent?",
    body: [
      "A diagram can tell an agent which service owns a task. It takes a running test to show whether the code follows that design. Imagine a checkout that makes customers wait while it sends a receipt. We’ll move delivery into a background worker and check what happens when that worker stops."
    ]
  },
  {
    id: "shorten-the-gap",
    heading: "What do you need before starting?",
    level: 3,
    body: [
      "Use a development project with a checkout, a test queue and a way to inspect outgoing messages without sending real email. Run the existing tests first. This is a worked design example, so adapt the checks to your own project."
    ]
  },
  {
    id: "understand",
    heading: "1. Trace the current checkout",
    body: [
      "Follow one test order from submission to confirmation. Locate the code that saves the order and the call that sends the receipt. Record whether the customer must wait for both operations."
    ]
  },
  {
    id: "understand-goal",
    heading: "What if the implementation differs from the map?",
    level: 3,
    body: [
      "Mark the discrepancy on the diagram and confirm which version is running. If delivery already happens in a worker, investigate the delay before adding a second queue."
    ]
  },
  {
    id: "map",
    heading: "2. Map the services and their owners",
    body: [
      "Draw the checkout, order store and email service on an [AI canvas](/ai-canvas). Label each arrow with what travels across it. A reviewer should be able to point to the call that delays confirmation."
    ],
    image: {
      src: "/assets/auth-canvas.png",
      alt: "Drawsy AI canvas mapping idea, context, AI agent, plan, and build on an editable board"
    }
  },
  {
    id: "design",
    heading: "3. Draw the proposed change",
    body: [
      "Add a queue and a worker to the proposed map. The checkout records a receipt request with the order. A worker sends the email later. The customer should be able to see confirmation while delivery is pending."
    ],
    pre: [
      "Checkout → saved order and pending receipt → confirmation\nPending receipt → queue → worker → test inbox"
    ]
  },
  {
    id: "design-responsibility",
    heading: "Who handles a failed handoff?",
    level: 3,
    body: [
      "Have the team decide how to recover if the order saves but the queue is unavailable. In this example the saved request stays pending until it can be queued. Ask a reviewer to confirm the recovery path."
    ]
  },
  {
    id: "contextualize",
    heading: "4. Give the agent the design constraints",
    body: [
      "Share the two diagrams, the checkout handler, the project’s existing queue example and the test for the confirmation screen. Use [context engineering](/blog/context-engineering-for-ai-agents) to explain which behavior must stay the same."
    ],
    image: {
      src: "/assets/give-context.png",
      alt: "Connected project sources feeding into AI context on Drawsy AI"
    }
  },
  {
    id: "contextualize-framing",
    heading: "What should the task say?",
    level: 3,
    body: [
      "Give the agent a request it can check against the code. For example, “Find where checkout waits for email. Propose a change that keeps the confirmation response intact. Show how a pending receipt survives a queue failure. Wait for review.”"
    ]
  },
  {
    id: "agent",
    heading: "5. Ask the agent for a plan",
    body: [
      "Ask the agent to name the files it expects to change and the tests it will run. If you use a local project, [connect your coding agent through Companion](/blog/local-ai-coding-agent-ai-canvas) first."
    ]
  },
  {
    id: "agent-definition",
    heading: "How do you review the plan?",
    level: 3,
    body: [
      "Check that the plan covers both the checkout and the worker. If the agent proposes an unfamiliar queue library, point it to the existing queue example and ask what that implementation lacks."
    ]
  },
  {
    id: "build",
    heading: "6. Implement one change at a time",
    body: [
      "Start with a test that pauses delivery and checks checkout confirmation. Confirm that it exposes the original delay. Then implement the handoff and review the code changes before running the test again."
    ]
  },
  {
    id: "build-credible",
    heading: "What should you look for in the code?",
    level: 3,
    body: [
      "Check that a failed save cannot trigger a receipt for a nonexistent order. Look for a stable order identifier so the worker can recognize a repeated request."
    ]
  },
  {
    id: "run",
    heading: "7. Run the project with delivery paused",
    body: [
      "Start the development app using the repository’s instructions. Pause the test worker and place an order. Expect a confirmation and one pending receipt. If checkout stalls, trace whether the handler still waits for delivery."
    ],
    image: {
      src: "/assets/hero-canvas-preview.webp",
      alt: "Drawsy AI canvas with architecture diagram and live app output side by side"
    }
  },
  {
    id: "run-detail",
    heading: "Where does the live preview fit?",
    level: 3,
    body: [
      "Place the running app beside its diagram in a supported Drawsy AI preview. If the app cannot open there, use a browser tab. Check the queue separately because the confirmation screen cannot show whether delivery succeeded."
    ]
  },
  {
    id: "live-preview",
    heading: "8. Compare the running behavior with the diagram",
    body: [
      "Resume the worker. For the test order, expect one receipt in the test inbox and no pending request. Trace its order identifier from the confirmation through the queue to the worker."
    ]
  },
  {
    id: "live-preview-payoff",
    heading: "What if two receipts arrive?",
    level: 3,
    body: [
      "Compare the request identifiers for the two deliveries. Check whether checkout created two requests or the worker processed one twice. Add a regression test for the case you reproduce."
    ]
  },
  {
    id: "what-we-learned",
    heading: "What belongs in the review?",
    body: [
      "Attach the proposed diagram and the observed results to the code review. For the receipt example, include these independent checks."
    ],
    bullets: [
      "Worker paused — checkout still confirms the order.",
      "Worker resumed — the expected receipt reaches the test inbox.",
      "Queue unavailable — the request remains recoverable.",
      "Request repeated — the test inbox still contains one receipt for that order."
    ]
  },
  {
    id: "what-this-is-not",
    heading: "What does a successful preview leave untested?",
    level: 3,
    body: [
      "A working screen proves only what the reviewer saw in that run. The team still needs to test concurrent orders, retry limits and recovery after the worker stops midway through delivery."
    ]
  },
  {
    id: "where-to-go",
    heading: "How do you keep the design current?",
    body: [
      "Update the [repository architecture map in DRAW.md](/blog/why-we-built-draw-md) to show the accepted handoff. Link the test that proves what happens when the worker is paused."
    ]
  }
];

const faqs = [
  {
    question: "Can I start with a sketch instead of an editable diagram?",
    answer: "Yes. Label the components and describe the arrows in text if your agent cannot inspect the sketch. Ask it to identify the affected code before making edits."
  },
  {
    question: "What if I cannot run an email worker locally?",
    answer: "Use a test substitute that records receipt requests. Report that you verified the handoff only. Schedule a separate integration check for delivery."
  },
  {
    question: "Should the diagram include rejected designs?",
    answer: "Keep rejected options in a decision note. Link the note from the accepted design when a future developer might reasonably propose the same alternative."
  }
];

const faqMarkdown = [
  "## Frequently asked questions",
  "",
  ...faqs.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
].join("\n");

export const fromArchitectureDiagramToRunningSoftwarePost: BlogPost = {
  slug,
  title,
  seoTitle: "From Architecture Diagram to Code with an AI Agent",
  description,
  tldr,
  publishedAt: "2026-08-27T14:00:00.000Z",
  updatedAt: "2026-12-13T15:55:00.000Z",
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
  readingTimeMinutes: 5,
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
  markdown: sectionsToMarkdown(title, tldr, sections, [
    faqMarkdown,
    "## Related reading",
    "",
    "- [AI System Architecture Tool](/use-cases/system-architecture)",
    "- [AI Workspace for Developers](/use-cases/developers)",
    "- [AI Coding Agents](/ai-coding-agents)",
    "- [Context Engineering](/context-engineering)",
    "- [Connected Context](/connected-context)",
    "- [AI Canvas](/ai-canvas)",
    "- [Why We Built DRAW.md](/blog/why-we-built-draw-md)",
    `- Start on the canvas: ${canvasLink}`,
  ].join("\n")),
};
