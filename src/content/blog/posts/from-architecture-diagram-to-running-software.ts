import {
  canvasLink,
  sectionsToMarkdown,
  type ContentSection,
} from "@/content/utils";
import type { BlogPost } from "../types";

const slug = "from-architecture-diagram-to-running-software";
const title = "From Architecture Diagram to Running Software with an AI Coding Agent";
const description =
  "Move receipt email out of checkout with a coding agent. Map the transaction, review the proposed code and test what happens when the mail worker stops.";

const tldr =
  "Turn an architecture diagram into working software by choosing one observable change, tracing it to the code and testing the failure path. In this example, checkout should confirm a saved order even when the email service is unavailable.";

const sections: ContentSection[] = [
  {
    id: "old-workflow",
    previousIds: [
      "shorten-the-gap",
      "understand",
      "understand-goal",
      "map"
    ],
    heading: "Trace the wait in checkout",
    body: [
      "Use a development checkout with a test database and a fake mail service you can pause. Keep real payments and customer addresses out of this exercise. In this hypothetical store, the server saves an order, asks the mail service to send a receipt and waits for a reply before showing confirmation. When mail stalls, the customer waits for an order that already exists.",
      "Draw the current calls on an [architecture canvas](/use-cases/system-architecture). Label each arrow with what the caller waits for. Check the handler against the drawing. If the handler already returns before sending mail, investigate the delay before adding a worker."
    ],
    pre: [
      "Current path\nCheckout → save order → wait for mail → confirm order\n\nProposed path\nCheckout → save order and receipt request together → confirm order\nWorker → read pending request → send receipt → record outcome"
    ]
  },
  {
    id: "design",
    previousIds: [
      "design-responsibility"
    ],
    heading: "Put the receipt request in the same transaction",
    body: [
      "Write the order and a pending receipt request in one database transaction. If the request cannot be saved, the order write rolls back too. Once the transaction commits, checkout can return the order number while a background worker handles delivery.",
      "The important detail is the gap between two writes. If checkout commits an order and then crashes before it queues the receipt, a worker scanning the queue has nothing to find. The [transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) closes that gap by storing the work alongside the business change.",
      "A second gap remains. The worker can crash after the mail provider accepts the message but before it records success. Label that point on the drawing. It determines how retries must work."
    ]
  },
  {
    id: "agent",
    previousIds: [
      "agent-definition",
      "contextualize",
      "contextualize-framing"
    ],
    heading: "Ask the agent to locate the commit",
    body: [
      "Point the [coding agent](/blog/local-ai-coding-agent-ai-canvas) to the checkout handler, order repository, mail adapter and test command. Include an existing worker if the project already has one. Ask for a plan against those files before approving a migration.",
      "“Show where the order commits today. Propose the smallest change that saves one pending receipt per order in that transaction. Reuse the existing mail adapter. Preserve the checkout response and payment logic. List the files you need to change and the tests that would fail today.”",
      "If the plan introduces a new queue service, ask which requirement needs it. A worker reading pending database rows may be sufficient for this exercise.",
      "Review the proposed patch against this transaction sketch. The two inserts must use the same database connection and transaction. Force the second insert to fail and check that neither row remains."
    ],
    pre: [
      "Pseudocode for checkout\n  begin transaction\n    order = save_order(cart)\n    save_pending_receipt(order.id)\n  commit or roll back both writes on error\n  return confirmation only after commit"
    ]
  },
  {
    id: "build",
    previousIds: [
      "build-credible",
      "run",
      "run-detail"
    ],
    heading: "Test the change with the worker stopped",
    body: [
      "Run each checkout test with a fresh database and a fake mail service that records attempts. The table gives expected results for this example. Stop the worker, submit one order and record the order number. Look up that same number in the database before restarting the worker. A confirmation screen alone cannot tell you whether the receipt request survived."
    ],
    table: {
      headers: [
        "Test",
        "Expected observation"
      ],
      rows: [
        [
          "Worker paused",
          "Checkout succeeds. One order and one pending receipt share the order identifier (ID)."
        ],
        [
          "Worker restarted after a pause",
          "The fake service accepts the pending receipt. The worker records completion."
        ],
        [
          "Receipt write fails",
          "The transaction rolls back. Checkout reports failure."
        ],
        [
          "Worker crashes after acceptance",
          "A retry uses the same delivery identifier. Check the fake mail service for duplicate sends."
        ]
      ]
    }
  },
  {
    id: "what-we-learned",
    previousIds: [
      "what-this-is-not"
    ],
    heading: "A retry can still send two emails",
    body: [
      "Check what the mail provider actually guarantees. A unique row in the database prevents a second request record, but the worker can send that same row twice. If the provider supports deduplication, reuse a stable key for each attempt at the same receipt and test the provider’s retention window.",
      "If the provider cannot identify a previous send, document the risk. Decide how to reconcile an unknown outcome before enabling automatic retries. A fake mail service that always succeeds will hide this problem."
    ]
  },
  {
    id: "diagram-sync",
    heading: "Keeping the architecture diagram in sync with code",
    body: [
      "Review the diagram in the same pull request as the checkout change. Trace each arrow to a call or a stored record. If checkout still calls the mail provider directly, the new worker diagram is ahead of the code.",
      "For an automated check, have your build flag changes to the checkout handler or receipt worker when the [DRAW.md file](/blog/why-we-built-draw-md#draw-md-example) hasn’t changed. Ask the reviewer to update the map or explain why the existing arrows still hold.",
      "A file check can catch a forgotten review. It can’t redraw the system or verify an arrow. Keep the worker test in the build even when the diagram changes."
    ]
  },
  {
    id: "live-preview",
    previousIds: [
      "live-preview-payoff",
      "where-to-go"
    ],
    heading: "Compare the preview with the order record",
    body: [
      "Compare the checkout confirmation in your test store with the saved order while the receipt worker is stopped. The screen should show the order number without promising that email has arrived. Restart the worker and match the receipt to that number. If the receipt never arrives, check the pending row before investigating the mail adapter.",
      "Attach the test results and the changed diagram to the review. If your team keeps architecture in [DRAW.md](/blog/why-we-built-draw-md), include the new worker and the retry behavior in the same change."
    ],
    image: {
      src: "/assets/hero-canvas-preview.webp",
      alt: "Drawsy AI canvas with architecture diagram and live app output side by side"
    }
  }
];

const faqs = [
  {
    question: "Does this design prevent duplicate orders?",
    answer: "No. Repeated checkout submissions need their own protection. Test two attempts with the same checkout reference separately from receipt delivery."
  },
  {
    question: "How should we handle a deliberate resend?",
    answer: "Give a deliberate resend its own delivery ID. Keep the original order ID so support can trace both messages back to the purchase."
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
  updatedAt: "2026-12-17T17:12:30.000Z",
  authorSlug: "shivam-nimbalkar",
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
  readingTimeMinutes: 4,
  featured: true,
  sections,
  faqs,
  cta: {
    title: "Trace a checkout request",
    description:
      "Draw the calls that block confirmation and mark the point where the order becomes durable.",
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
