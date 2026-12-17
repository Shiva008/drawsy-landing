import {
  canvasLink,
  sectionsToMarkdown,
  type ContentSection,
} from "@/content/utils";
import type { BlogPost } from "../types";

const slug = "ai-workspace-context-canvas-agents";
const title = "AI Workspace vs. Chat: When to Use a Shared Canvas";
const description =
  "Decide when to keep a task in chat and when to move it to a shared canvas. Follow a receipt issue from support through a product design review to a coding agent.";

const tldr =
  "Use chat for a question you can resolve in one exchange. Move to a shared canvas when someone needs to compare sources, challenge a conclusion or pick up the work later. A good test is whether a teammate can tell what remains undecided without reading the conversation.";

const sections: ContentSection[] = [
  {
    id: "intro",
    previousIds: [
      "chat-problem",
      "answers-to-action",
      "context-problem"
    ],
    heading: "Two receipts, one customer",
    body: [
      "Check the order numbers before assuming a duplicate charge. Imagine a customer writes, “I tapped Pay once and got two receipts.” Support wants to reply quickly. A chat assistant can draft a useful first response asking for the order number on each receipt and the approximate time of purchase.",
      "Then the customer sends two different order numbers. Someone needs to compare those orders with a payment record. A well-written reply can still be wrong if it implies that the customer paid twice.",
      "This is where we’d move the investigation to a shared board. Support needs the customer’s account of the problem. Engineering needs the request history. Both teams need to see what’s missing."
    ]
  },
  {
    id: "why-canvas",
    previousIds: [
      "what-is-workspace",
      "canvases-real",
      "many-ways",
      "evolution",
      "next-gen"
    ],
    heading: "Chat or canvas?",
    body: [
      "Choose the smallest workspace that keeps the evidence in view. An [AI workspace](/ai-workspace) can include both a conversation and an [editable canvas](/ai-canvas). At Drawsy AI, we use one fictional support case to compare both formats. We judge each by what the next shift needs to reconstruct. We haven’t timed either workflow.",
      "In chat, a correction arrives after the original claim. On a canvas, you can put the correction beside the claim and mark the old interpretation as superseded. That extra upkeep pays off when people return to the same material."
    ],
    table: {
      headers: [
        "Task",
        "Start with",
        "What to keep"
      ],
      rows: [
        [
          "Draft a reply",
          "Chat",
          "The reviewed message"
        ],
        [
          "Compare order and payment records",
          "Canvas",
          "Source links and the unresolved discrepancy"
        ],
        [
          "Choose a fix across teams",
          "Canvas",
          "The decision, owner and test"
        ],
        [
          "Polish the final update",
          "Chat",
          "A short list of confirmed facts"
        ]
      ]
    }
  },
  {
    id: "design-handoff",
    heading: "A shared canvas for product design reviews",
    body: [
      "Use a mock checkout screen, a redacted ticket and sample order data for the design review. Give the design agent only those materials. Ask it to sketch what the customer sees while payment is pending. Keep the original screen beside the proposal so the designer can spot exactly what changed.",
      "Suppose the request times out. The team needs to decide whether it’s safe to show Pay again. A timeout alone doesn’t tell you whether the store accepted the order. Mark that state as unresolved until an engineer confirms how to look up the first attempt.",
      "Hand the coding agent a test it can run in a sandbox. Delay the first response, tap Pay twice and count the orders and receipt requests separately. Two emails might still trace back to one order."
    ]
  },
  {
    id: "scattered-tools",
    previousIds: [
      "progress",
      "for-roles",
      "missing-layer"
    ],
    heading: "A board the next shift can use",
    body: [
      "Put the refund decision at the top of the shared board and link each claim to its source. For this fictional case, the decision is whether support has enough evidence to offer a refund. Keep customer details in the restricted support system. Use anonymized references on the board.",
      "At 10:02, support links orders A and B. At 10:06, engineering finds two requests carrying the same checkout reference. The payment record is still missing. A shift change at 10:10 is a good moment to test the board. Can the next rep explain why the refund is on hold?"
    ],
    table: {
      headers: [
        "Evidence",
        "What it establishes",
        "Next check"
      ],
      rows: [
        [
          "Two receipts",
          "The customer got two messages",
          "Support compares order numbers"
        ],
        [
          "Orders A and B",
          "Two order records exist",
          "Engineering traces the retry"
        ],
        [
          "Same checkout reference",
          "The requests may be related",
          "Payments checks captured amounts and transaction identifiers"
        ]
      ]
    }
  },
  {
    id: "then-agent",
    previousIds: [
      "prompt-to-context",
      "local-agents",
      "companion",
      "files-yours",
      "context-design"
    ],
    heading: "Give the coding agent one question",
    body: [
      "Ask the agent to trace how a retry could create a second order. Keep the payment investigation with the person who has access to the ledger. A code path can explain how a duplicate could happen, but only transaction records can establish what the customer paid.",
      "If you use Drawsy AI, [connect a local coding agent](/blog/local-ai-coding-agent-ai-canvas) to the relevant project. Give it a small, sanitized example and a clear stopping point.",
      "“Trace two checkout requests with the same reference through the order handler. Identify the check that prevents a second insert. Cite the file and test that cover it. If the check is missing, propose a failing test and stop before editing.”",
      "An engineer can then compare the cited code with the version running at the time. The [six-step context guide](/blog/context-engineering-for-ai-agents) covers how to narrow an assignment like this."
    ]
  },
  {
    id: "future",
    previousIds: [
      "productivity",
      "drawsy-fits"
    ],
    heading: "When to go back to chat",
    body: [
      "Return to chat when support can explain the duplicate order in one verified message. Suppose the payments team confirms a single charge and engineering cancels the duplicate order. Support can now draft a reply from those two facts. Leave the retry bug in the issue tracker with its reproduction steps.",
      "If the next person can work from that ticket alone, close the board. Keeping two copies of a changing decision gives the team another place to check."
    ]
  }
];

const faqs = [
  {
    question: "Would a shared chat link be enough?",
    answer: "Yes, if the decision is easy to find and everyone has permission to see the thread. Try sending a summary and a link before creating a board."
  },
  {
    question: "What if the team already uses a ticket tracker?",
    answer: "Keep ownership and status in the tracker. Use a canvas temporarily when comparing evidence side by side helps resolve the ticket."
  }
];

const faqMarkdown = [
  "## Frequently asked questions",
  "",
  ...faqs.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
].join("\n");

export const aiWorkspaceContextCanvasAgentsPost: BlogPost = {
  slug,
  title,
  seoTitle: "AI Workspace vs. Chat: When to Use a Shared Canvas",
  description,
  tldr,
  publishedAt: "2026-08-23T12:00:00.000Z",
  updatedAt: "2026-12-17T17:12:30.000Z",
  authorSlug: "shivam-nimbalkar",
  category: "AI Workspace",
  tags: [
    "AI Workspace",
    "AI Canvas",
    "Context Engineering",
    "AI Agents",
    "Visual Thinking",
    "Developer Tools",
  ],
  keywords: [
    "AI workspace",
    "AI workspaces",
    "AI canvas",
    "AI agent workspace",
    "AI agents",
    "context engineering",
    "AI context",
    "agentic workflow",
    "visual AI workspace",
    "AI-native workspace",
    "AI coding agents",
    "AI development workspace",
    "AI canvas vs chat",
    "AI agent vs AI assistant",
  ],
  coverTitle: "Beyond chat",
  hero: "/blog/ai-workspace-context-canvas-agents-cover.svg",
  ogImage: "/blog/ai-workspace-context-canvas-agents-cover.png",
  heroAlt: "An orange line folds into a paper plane, illustrating the move from AI chat to action.",
  readingTimeMinutes: 4,
  featured: false,
  sections,
  faqs,
  cta: {
    title: "Map your first investigation",
    description:
      "Put a claim beside its source and give the next check an owner.",
    primaryLabel: "Start building free",
    primaryHref: canvasLink,
    secondaryLabel: "Explore Companion",
    secondaryHref: "/companion",
  },
  relatedSlugs: [
    "local-ai-coding-agent-ai-canvas",
    "context-engineering-for-ai-agents",
  ],
  relatedPages: [
    {
      title: "What Is an AI Workspace?",
      description: "How an AI workspace connects tools, people and project files.",
      href: "/ai-workspace",
    },
    {
      title: "What Is an AI Canvas?",
      description: "Visual boards where AI reads your context.",
      href: "/ai-canvas",
    },
    {
      title: "What Is Context Engineering?",
      description: "Designing what agents receive and when.",
      href: "/context-engineering",
    },
    {
      title: "Drawsy AI Companion",
      description: "Connect a local AI harness to your canvas.",
      href: "/companion",
    },
  ],
  markdown: sectionsToMarkdown(title, tldr, sections, [
    faqMarkdown,
    "## Related reading",
    "",
    "- [What Is an AI Workspace?](/ai-workspace)",
    "- [What Is an AI Canvas?](/ai-canvas)",
    "- [What Is Context Engineering?](/context-engineering)",
    "- [Context engineering in six steps](/blog/context-engineering-for-ai-agents)",
    "- [Connect a local coding agent](/blog/local-ai-coding-agent-ai-canvas)",
    "- [Drawsy AI Companion](/companion)",
    `- Start on the canvas: ${canvasLink}`,
  ].join("\n")),
};
