import {
  canvasLink,
  sectionsToMarkdown,
  type ContentSection,
} from "@/content/utils";
import type { BlogPost } from "../types";

const slug = "local-ai-coding-agent-ai-canvas";
const title = "How to Connect a Local AI Coding Agent to Your Canvas";
const description =
  "Connect Drawsy AI Companion to a local coding agent, verify folder access with a sample file and troubleshoot missing files or sign-in issues.";

const tldr =
  "Install Drawsy AI Companion, start a supported coding tool and connect a local folder from your canvas. Before opening a real repository, check that the agent can read a file whose contents you haven’t given it.";

const sections: ContentSection[] = [
  {
    id: "intro",
    previousIds: [
      "what-is-ai-coding-agent",
      "assistant-vs-agent",
      "what-is-local",
      "codex-and-opencode",
      "drawsy-companion",
      "subscription"
    ],
    heading: "Choose one coding tool",
    body: [
      "Start with one supported coding tool on a computer where you can install Drawsy AI Companion. The tool, sometimes called a harness, manages the agent’s session and access to files. Companion connects that tool to Drawsy AI.",
      "On Windows, macOS or Linux, use an empty test folder for the first request. If the tool uses a command-line interface (CLI), run it in your terminal. Check that the tool answers a simple question before connecting the canvas.",
      "If you use [Codex CLI](https://learn.chatgpt.com/docs/codex/cli), open it in a test folder and complete sign-in. If you use [OpenCode](https://opencode.ai/docs/providers/), check that your provider is configured. Use whichever tool already works. You only need one.",
      "Companion is free. Your model provider may charge for requests. Check the provider account separately from your [Drawsy AI plan](/pricing)."
    ],
    diagram: "companion-bridge"
  },
  {
    id: "privacy",
    heading: "Make a disposable test folder",
    body: [
      "Create an empty folder called `canvas-check`. Inside it, create a file named `README.md` and put a short, unusual phrase of your own on the first line. Save it. Keep the phrase out of the canvas and the chat.",
      "Use harmless text. A local tool can still send selected content to a remote model. Check its permissions and provider settings before using customer data, credentials or private source code. Use permissions to enforce limits. A prompt alone cannot restrict file access."
    ]
  },
  {
    id: "setup",
    previousIds: [
      "visual-workflow",
      "why-canvas",
      "fragmented-workflow"
    ],
    heading: "Connect the folder in Drawsy AI",
    body: [
      "Open [Companion downloads](/companion#download) on the computer with the test folder. Check the selected operating system and choose one installation method. For the desktop app, follow the download link for your system and finish the installation. Launch Companion if it didn’t open automatically.",
      "With Companion running, open [Drawsy AI](https://drawsyai.com), sign in if prompted and create a canvas. Connect a project and choose `canvas-check`. Confirm that the selected folder is the one containing your file. The [illustrated setup steps](/companion#after-install) show the sequence.",
      "Use the connected agent to send the request below. If the tool asks to read a different directory or change files, stop and inspect the request."
    ],
    pre: [
      "Read the first line of README.md in the connected folder.\nQuote it exactly and give the relative file path.\nIf you cannot read it, report the error. Leave the files unchanged."
    ]
  },
  {
    id: "canvas-in-practice",
    previousIds: [
      "use-debugging"
    ],
    heading: "Verify the connection twice",
    body: [
      "Check whether the connected agent can read the current first line of `canvas-check/README.md`. Compare its reply with the file. Now replace the line with a different phrase, save the file and ask the agent to read it again. Seeing the second phrase gives you evidence that the agent can retrieve the current contents. This check doesn’t establish write access. If it fails, match the symptom to the first check below."
    ],
    table: {
      headers: [
        "Symptom",
        "First check"
      ],
      rows: [
        [
          "No connection",
          "Confirm Companion is running on the computer with the folder."
        ],
        [
          "Sign-in error",
          "Try a request directly in the coding tool and check the provider account."
        ],
        [
          "File missing",
          "Check the project root, file name and read permissions."
        ],
        [
          "Old phrase returned",
          "Confirm the edit is saved. Ask for a fresh read in a new session."
        ]
      ]
    }
  },
  {
    id: "use-cases",
    previousIds: [
      "use-architecture",
      "use-planning",
      "use-design",
      "use-research",
      "use-agents",
      "canvas-vs-chat",
      "future",
      "try-it"
    ],
    heading: "Try a read-only task in a real project",
    body: [
      "Choose an approved project and put a single expected behavior on the [canvas](/ai-canvas). For example, a designer expects a transparent background when exporting a diagram as a PNG image file. Put a sample export beside the expected result. View both on a dark background so an opaque white rectangle is easy to spot.",
      "Ask the agent to trace the PNG export and identify where the background is painted. Request a file reference and a proposed test. Compare the cited branch with the exported file before authorizing an edit. If the agent finds only the on-screen renderer, ask where the export process branches off.",
      "When the task grows, use the [context engineering guide](/blog/context-engineering-for-ai-agents) to decide which additional files and tests to include."
    ]
  }
];

const faqs = [
  {
    question: "Do I need to install the desktop app and the Node.js background service?",
    answer: "Choose one. Both provide the local connection. If you already have a working installation, try the file check before installing anything else."
  },
  {
    question: "Can a teammate use my local folder by opening a shared board?",
    answer: "A board link is insufficient for this setup. Have the teammate connect an authorized project on their own computer. Review any file excerpts on the board before sharing it."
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
  updatedAt: "2026-12-17T17:12:30.000Z",
  authorSlug: "shivam-nimbalkar",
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
  readingTimeMinutes: 4,
  featured: false,
  sections,
  faqs,
  cta: {
    title: "Check your first connection",
    description:
      "Install Companion on the computer where you saved the sample file.",
    primaryLabel: "Download Companion",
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
