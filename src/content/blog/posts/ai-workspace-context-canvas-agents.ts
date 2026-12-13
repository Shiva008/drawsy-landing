import {
  canvasLink,
  sectionsToMarkdown,
  type ContentSection,
} from "@/content/utils";
import type { BlogPost } from "../types";

const slug = "ai-workspace-context-canvas-agents";
const title = "AI Workspace vs. Chat: When to Use a Shared Canvas";
const description =
  "Compare chat and a shared AI canvas for software projects. See how teams keep requirements, diagrams and decisions together when handing work to an agent.";

const tldr =
  "Use chat for a question you can answer in one conversation. Use a shared canvas when a project spans several sessions or people. For example, put the architecture diagram, the requirement and the decision behind it together so the next developer can see why the team chose that design.";

const sections: ContentSection[] = [
  {
    id: "intro",
    heading: "When does a chat thread stop helping?",
    body: [
      "Ask “Why did this order appear twice?” in chat if you have the relevant log. If support, engineering and product each hold a different clue, start a shared investigation on a canvas."
    ]
  },
  {
    id: "chat-problem",
    heading: "What gets lost in a handoff?",
    level: 3,
    body: [
      "A chat transcript records the order of the conversation. A developer taking over the duplicate order investigation needs the current theory, the evidence for it and the test that could disprove it."
    ],
    diagram: "fragmented-chat-copy"
  },
  {
    id: "answers-to-action",
    heading: "When should you bring in a coding agent?",
    level: 3,
    body: [
      "Bring in an [AI coding agent](/ai-coding-agents) when you need someone to trace the request through the repository. Keep the discussion in chat if you only need an explanation of a log entry."
    ]
  },
  {
    id: "context-problem",
    heading: "Which facts does the agent need?",
    level: 3,
    body: [
      "Give the agent a sample request with customer details removed, the order creation code and the rule for retries. Leave unrelated tickets out so the agent can focus on the second request."
    ]
  },
  {
    id: "prompt-to-context",
    heading: "How do you turn the question into a task?",
    level: 3,
    body: [
      "Replace “Fix duplicate orders” with “Trace two attempts to submit the same cart. Show where each order is saved and identify the test that covers retries. Wait for review before editing.” This is [context engineering](/blog/context-engineering-for-ai-agents) in practice."
    ],
    diagram: "prompt-vs-context"
  },
  {
    id: "why-canvas",
    heading: "What does a canvas add to chat?",
    body: [
      "An [AI canvas](/ai-canvas) lets you put two request timelines side by side. Draw a line from each request to the order it created. Two lines ending at different orders make the suspected duplicate easy to spot."
    ],
    diagram: "chat-vs-canvas"
  },
  {
    id: "canvases-real",
    heading: "How do other tools use a canvas?",
    level: 3,
    body: [
      "[Google’s Canvas in AI Mode](https://blog.google/products-and-platforms/products/search/ai-mode-canvas-writing-coding/) gives people a place to develop plans and code. [GitHub’s canvas guide](https://github.blog/ai-and-ml/github-copilot/how-to-build-interactive-experiences-with-canvases/) describes interactive views for work that spans several sources.",
      "We build Drawsy AI. We chose these published examples to illustrate two uses of a canvas. We haven’t benchmarked the products against each other."
    ]
  },
  {
    id: "what-is-workspace",
    heading: "What is an AI workspace?",
    body: [
      "An [AI workspace](/ai-workspace) brings project material and tools together so people can ask questions and act on the answers. A canvas is one way to arrange that material. Chat can still handle individual questions."
    ],
    diagram: "ai-workspace-layers"
  },
  {
    id: "scattered-tools",
    heading: "Which sources belong on the board?",
    level: 3,
    body: [
      "Link to the current ticket and the relevant code revision. Copy only the small excerpt that explains the problem. If the ticket changes, the next developer can check the original."
    ],
    diagram: "scattered-tools"
  },
  {
    id: "many-ways",
    heading: "How should you organize the investigation?",
    level: 3,
    body: [
      "Group evidence by the question it answers. For the duplicate order example, give each of these three views a specific job."
    ],
    bullets: [
      "Timeline — compare the first submission with the retry.",
      "System map — identify the service that writes the order.",
      "Decision note — explain what should happen on a retry."
    ]
  },
  {
    id: "progress",
    heading: "How do you know the board is useful?",
    level: 3,
    body: [
      "Ask a teammate to find the next test without reading the transcript. If they have to ask which theory is current, mark discarded explanations and put the open question beside the evidence."
    ],
    diagram: "progress-not-chat"
  },
  {
    id: "then-agent",
    heading: "Who decides what the agent can change?",
    body: [
      "The team decides how retries should work. Ask the agent to propose a change only after someone confirms whether a repeated request should return the original order."
    ],
    diagram: "visual-dev-workflow"
  },
  {
    id: "local-agents",
    heading: "When do you need a local agent?",
    level: 3,
    body: [
      "Use a local agent when the task depends on files or tests on your machine. A discussion of the customer’s expected experience can stay on the board."
    ]
  },
  {
    id: "companion",
    heading: "How does Drawsy AI connect to a project?",
    level: 3,
    body: [
      "[Drawsy AI Companion](/companion) connects the browser canvas to a selected folder and a supported coding tool on your computer. Follow the [local agent setup guide](/blog/local-ai-coding-agent-ai-canvas) to check the connection."
    ],
    diagram: "companion-bridge"
  },
  {
    id: "files-yours",
    heading: "What data can leave the computer?",
    level: 3,
    body: [
      "A local tool can send prompts and code to a hosted model. Check the provider settings and your team’s sharing rules before including project data."
    ]
  },
  {
    id: "missing-layer",
    heading: "How does a team share a decision?",
    body: [
      "Write down the expected behavior next to the evidence. In the order example, a decision might read “A retry with the same request ID returns the existing order. A new purchase gets a new ID.”"
    ],
    diagram: "missing-layer"
  },
  {
    id: "for-roles",
    heading: "What does each teammate contribute?",
    level: 3,
    body: [
      "For a checkout investigation, assign responsibility for each open question. These roles can overlap on a small team."
    ],
    bullets: [
      "Support — supply a sanitized report and the time of each attempt.",
      "Product — distinguish an accidental retry from a second purchase.",
      "Engineering — link the test that distinguishes those two cases."
    ]
  },
  {
    id: "next-gen",
    heading: "Where should the agent stop?",
    level: 3,
    body: [
      "Ask the agent to stop when it finds two plausible ways to identify a retry. Using a cart number could block a legitimate second order. The team needs to choose which identifier represents a single purchase."
    ]
  },
  {
    id: "evolution",
    heading: "When should you switch back to chat?",
    level: 3,
    body: [
      "Switch back to chat for a narrow follow-up such as “Which test covers a repeat request?” Save the answer on the board only if it changes the investigation."
    ],
    diagram: "interface-evolution"
  },
  {
    id: "context-design",
    heading: "What should survive the next session?",
    level: 3,
    body: [
      "Keep the decision, a link to its test and an owner for any unresolved question. Remove outdated instructions so a returning developer can tell which behavior to preserve."
    ]
  },
  {
    id: "productivity",
    heading: "Is the extra setup worth it?",
    body: [
      "Skip the board for a short question with a single source. For recurring work, try one handoff and ask the next developer which facts they still had to look up."
    ]
  },
  {
    id: "drawsy-fits",
    heading: "How can you try this in Drawsy AI?",
    level: 3,
    body: [
      "Follow the [Drawsy AI setup guide](/how-to) and put a requirement beside the diagram it affects. Add the test result under the connection it verifies."
    ]
  },
  {
    id: "future",
    heading: "What should you do after the fix?",
    level: 3,
    body: [
      "Link the reviewed change from the board and close the investigation. If the fix changed a service boundary, [update the architecture map in the repository](/blog/why-we-built-draw-md)."
    ]
  }
];

const faqs = [
  {
    question: "Can a saved chat be enough?",
    answer: "Yes. If everyone can find the decision and its evidence in one short thread, keep using it."
  },
  {
    question: "Do we have to move our tickets into Drawsy AI?",
    answer: "No. Keep the ticket in the tool your team maintains. Link the relevant decision to it and check that reviewers can open the source."
  },
  {
    question: "What if the team disagrees about the diagram?",
    answer: "Mark the disputed connection as a question. Ask the service owner to trace a sample request before anyone uses that connection as an instruction."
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
  updatedAt: "2026-12-13T15:55:00.000Z",
  authorSlug: "shivam-nimbalkar",
  reviewedBy: "Drawsy AI engineering team",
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
  readingTimeMinutes: 6,
  featured: false,
  sections,
  faqs,
  cta: {
    title: "Map your first investigation",
    description:
      "Bring ideas, context, tools, and AI together on one canvas — then connect local agents when you need execution.",
    primaryLabel: "Start building with Drawsy AI",
    primaryHref: canvasLink,
    secondaryLabel: "Explore Drawsy AI Companion",
    secondaryHref: "/companion",
  },
  relatedSlugs: [
    "local-ai-coding-agent-ai-canvas",
    "context-engineering-for-ai-agents",
  ],
  relatedPages: [
    {
      title: "What Is an AI Workspace?",
      description: "Canonical definition of the AI workspace.",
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
