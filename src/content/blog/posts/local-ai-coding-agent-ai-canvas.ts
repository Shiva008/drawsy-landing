import {
  canvasLink,
  sectionsToMarkdown,
  type ContentSection,
} from "@/content/utils";
import type { BlogPost } from "../types";

const slug = "local-ai-coding-agent-ai-canvas";
const title = "How to Connect a Local AI Coding Agent to Your Canvas";
const description =
  "Connect Codex CLI or OpenCode to your canvas with Drawsy AI Companion. Choose a project folder and learn when a local agent may send data to a model provider.";

const tldr =
  "Install Drawsy AI Companion and one supported coding tool, such as Codex CLI or OpenCode. Start Companion, open the canvas and choose the project folder and agent. The agent can work with local files, but a cloud model may still receive data from your project.";

const sections: ContentSection[] = [
  {
    id: "intro",
    heading: "What do you need before connecting?",
    body: [
      "Start with a folder you’re allowed to share with your chosen model, a working coding tool and [Drawsy AI Companion](/companion). Use a small sample project for the first connection. Check any provider sign-in requirements before opening the canvas."
    ]
  },
  {
    id: "what-is-ai-coding-agent",
    heading: "What does the coding agent do?",
    level: 3,
    body: [
      "An [AI coding agent](/ai-coding-agents) uses tools to inspect files, propose edits or run tests. The actions it can take depend on the tools and permissions available in your session."
    ]
  },
  {
    id: "assistant-vs-agent",
    heading: "When is an assistant enough?",
    level: 3,
    body: [
      "Use a text assistant to explain a pasted function. Choose an agent with file access when you need to trace that function across several files."
    ]
  },
  {
    id: "what-is-local",
    heading: "Which parts run locally?",
    level: 3,
    body: [
      "Companion and the local coding tool run on your computer. The tool may send prompts and file contents to a remote model. Check the configuration before connecting a private repository."
    ],
    diagram: "local-agent-machine"
  },
  {
    id: "codex-and-opencode",
    heading: "Which coding tool should you use?",
    body: [
      "Keep the supported tool that already works in your terminal. A harness is the program that connects your model to tools such as file search. One is enough.",
      "These are two documented command-line interface (CLI) examples. We build Companion and haven’t compared the tools’ performance. Check the [Companion installation options](/companion#download) for your setup."
    ],
    bullets: [
      "[Codex CLI](https://learn.chatgpt.com/docs/codex/cli) — use it if you already run Codex from your terminal. Confirm you can sign in first.",
      "[OpenCode](https://opencode.ai/docs/) — use it if your project already has a working OpenCode provider configuration. Check provider access before connecting."
    ],
    diagram: "companion-bridge"
  },
  {
    id: "why-canvas",
    heading: "Why connect an agent to a canvas?",
    body: [
      "Use an [AI canvas](/ai-canvas) to keep a visual requirement beside the code it affects. A developer can then check whether the agent’s proposed change matches the design."
    ],
    diagram: "chat-vs-canvas"
  },
  {
    id: "fragmented-workflow",
    heading: "What can get lost between tools?",
    level: 3,
    body: [
      "A developer reading a checkout ticket might miss a note on the design that says “Keep the cart after a failed payment.” Include that rule in the task so the agent can identify the relevant test."
    ],
    diagram: "fragmented-workflow"
  },
  {
    id: "visual-workflow",
    heading: "What should go on the board?",
    level: 3,
    body: [
      "Place the failed payment screen beside the expected cart state. Link the test that covers a retry. Use sample data so a reviewer can repeat the example."
    ],
    diagram: "visual-dev-workflow"
  },
  {
    id: "drawsy-companion",
    heading: "What does Companion connect?",
    level: 3,
    body: [
      "[Drawsy AI Companion](/companion) links your browser canvas to the local project and supported coding tool. The coding tool handles the model connection. Install and configure it separately."
    ],
    diagram: "companion-bridge"
  },
  {
    id: "setup",
    heading: "How to connect and verify a project",
    body: [
      "Use a sample folder with a recognizable file and a coding tool that can already answer a simple question in your terminal. These steps follow the [Companion setup guide](/companion#after-install).",
      "1. [Download Companion](/companion#download) for Windows, macOS or Linux. Check that the installer matches your operating system.\n2. Install and start Companion. Leave it running while you use the canvas.\n3. Open [Drawsy AI](https://drawsyai.com) on the same computer and sign in if prompted. Check that the canvas can connect to Companion.\n4. Choose the sample folder and your available coding agent. Confirm the project name matches the folder you selected.\n5. Ask the agent to list the top-level files without editing them. Compare its answer with the folder on disk.",
      "If the file list is wrong, stop and check the selected folder. If no agent appears, confirm the tool starts in a fresh terminal and check that Companion is running. Retry the read-only request before allowing edits."
    ]
  },
  {
    id: "canvas-in-practice",
    heading: "What should you ask after verifying the connection?",
    body: [
      "With a sample checkout project connected through Companion, ask the agent “Find the test that covers a failed payment. Tell me which file checks the cart after failure. If no test exists, say so. Leave the files unchanged.” Open the named file yourself before relying on the answer."
    ]
  },
  {
    id: "use-cases",
    heading: "Six ways to use the connection",
    body: [
      "Choose an example that matches your immediate task. Each pairs an item on the canvas with something you can verify in the project."
    ]
  },
  {
    id: "use-architecture",
    heading: "System architecture",
    level: 3,
    body: [
      "Trace an arrow on a service diagram to the function that makes the request. Mark an unverified connection as an open question."
    ]
  },
  {
    id: "use-planning",
    heading: "Product planning",
    level: 3,
    body: [
      "Match a proposed checkout rule to an existing test. Add a task for any behavior the current tests miss."
    ]
  },
  {
    id: "use-research",
    heading: "Research",
    level: 3,
    body: [
      "Link the library documentation and ask the agent to find the installed version. Check that the documented feature exists in that version."
    ]
  },
  {
    id: "use-debugging",
    heading: "Debugging",
    level: 3,
    body: [
      "Place a sanitized error beside the steps that reproduce it. Ask the agent to locate the failing code path and confirm it with a test."
    ],
    diagram: "debugging-canvas"
  },
  {
    id: "use-design",
    heading: "Technical design",
    level: 3,
    body: [
      "Compare a proposed response format with the screen that reads it. Identify the fields the screen still needs before changing the format."
    ]
  },
  {
    id: "use-agents",
    heading: "Code review",
    level: 3,
    body: [
      "Ask the agent to match each changed file to a requirement. Investigate any edit that falls outside the agreed task."
    ],
    diagram: "agentic-control-surface"
  },
  {
    id: "privacy",
    heading: "Does local access keep all data on the computer?",
    body: [
      "No. Your harness may use a hosted model or have permissions beyond the selected folder. Check what the tool can read and what the provider receives. If your team cannot approve that data flow, stay with a sample project."
    ]
  },
  {
    id: "subscription",
    heading: "Does Companion require a paid plan?",
    body: [
      "You can use [Companion](/companion) with a local agent on the free Drawsy AI plan. Your agent or model provider may charge separately. Check [Drawsy AI pricing](/pricing) if you need cloud features."
    ]
  },
  {
    id: "canvas-vs-chat",
    heading: "When is chat enough?",
    body: [
      "Keep a quick explanation in chat. Switch to a [shared canvas](/blog/ai-workspace-context-canvas-agents) when a reviewer needs the requirement, evidence and result together."
    ]
  },
  {
    id: "future",
    heading: "What should stay in your editor?",
    level: 3,
    body: [
      "Review the actual changes in your editor and run the project’s tests. Link the result to the decision on the board so a teammate can verify it."
    ]
  },
  {
    id: "try-it",
    heading: "How do you move to a real project?",
    body: [
      "Choose an approved project folder and repeat the file check. Once the agent identifies the right project, give it [one scoped task](/blog/context-engineering-for-ai-agents) and ask for a plan."
    ]
  }
];

const faqs = [
  {
    question: "What if the agent opens but cannot answer?",
    answer: "Try a simple question directly in the terminal. If that fails too, check the tool’s account and provider configuration before changing Companion."
  },
  {
    question: "Can I use a different coding tool later?",
    answer: "Yes, if Companion supports it. Configure the new tool separately and check its permissions before repeating the sample folder test."
  },
  {
    question: "Do I need Cloud Workspace for this?",
    answer: "No. Cloud Workspace runs the agent in a separate cloud environment. Use Companion when you want to work with a folder on your own computer."
  }
];

const faqMarkdown = [
  "## Frequently asked questions",
  "",
  ...faqs.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
].join("\n");

export const localAiCodingAgentAiCanvasPost: BlogPost = {
  slug,
  title,
  seoTitle: "Connect a Local AI Coding Agent to an AI Canvas",
  description,
  tldr,
  publishedAt: "2026-08-23T10:00:00.000Z",
  updatedAt: "2026-12-13T15:55:00.000Z",
  authorSlug: "shivam-nimbalkar",
  reviewedBy: "Drawsy AI engineering team",
  category: "AI Development",
  tags: [
    "AI Coding Agents",
    "Local AI",
    "AI Canvas",
    "Codex CLI",
    "OpenCode",
    "Developer Tools",
    "Drawsy AI Companion",
  ],
  keywords: [
    "local AI coding agent",
    "AI coding agent",
    "AI coding assistant",
    "Codex CLI",
    "OpenCode",
    "OpenCode CLI",
    "AI canvas",
    "infinite canvas for developers",
    "AI development workflow",
    "local-first development",
    "visual coding workspace",
    "agentic coding",
    "Drawsy AI Companion",
    "coding agent for local files",
  ],
  coverTitle: "Local agents",
  hero: "/blog/local-ai-coding-agent-ai-canvas-cover.svg",
  ogImage: "/blog/local-ai-coding-agent-ai-canvas-cover.png",
  heroAlt: "A line draws a robot with a signal running through its screen, representing a local coding agent.",
  readingTimeMinutes: 6,
  featured: false,
  sections,
  faqs,
  cta: {
    title: "Try the local agent + canvas workflow",
    description:
      "Keep your project on your machine. Use Drawsy AI for visual context. Connect your preferred AI harness through Companion.",
    primaryLabel: "Download Drawsy AI Companion",
    primaryHref: "/companion#download",
    secondaryLabel: "Open the canvas",
    secondaryHref: canvasLink,
  },
  relatedSlugs: [
    "ai-workspace-context-canvas-agents",
    "context-engineering-for-ai-agents",
  ],
  relatedPages: [
    {
      title: "When to use a shared canvas",
      description: "Compare chat and a canvas for a team investigation.",
      href: "/blog/ai-workspace-context-canvas-agents",
    },
    {
      title: "Drawsy AI Companion",
      description: "Connect a local AI harness and your project files.",
      href: "/companion",
    },
    {
      title: "Companion setup",
      description: "Install steps for Windows, macOS, and Linux.",
      href: "/companion#after-install",
    },
    {
      title: "What Are AI Coding Agents?",
      description: "Assistants vs agents, tools, and project context.",
      href: "/ai-coding-agents",
    },
    {
      title: "What Is an AI Canvas?",
      description: "Visual workspace for diagrams, plans, and AI context.",
      href: "/ai-canvas",
    },
    {
      title: "Use cases",
      description: "Where visual AI development shows up in practice.",
      href: "/#use-cases",
    },
  ],
  markdown: sectionsToMarkdown(title, tldr, sections, [
    faqMarkdown,
    "## Related reading",
    "",
    "- [When to use a shared canvas](/blog/ai-workspace-context-canvas-agents)",
    "- [Drawsy AI Companion](/companion)",
    "- [Download Companion](/companion#download)",
    "- [Companion setup](/companion#after-install)",
    "- [What Are AI Coding Agents?](/ai-coding-agents)",
    "- [What Is an AI Canvas?](/ai-canvas)",
    "- [Use cases](/#use-cases)",
    "- [Context engineering in six steps](/blog/context-engineering-for-ai-agents)",
    `- Start on the canvas: ${canvasLink}`,
  ].join("\n")),
};
