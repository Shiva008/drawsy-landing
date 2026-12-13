import {
  canvasLink,
  sectionsToMarkdown,
  type ContentSection,
} from "@/content/utils";
import type { BlogPost } from "../types";

const slug = "local-ai-coding-agent-ai-canvas";
const title = "How to Use a Local AI Coding Agent with an AI Canvas";
const description =
  "Learn how local AI coding agents work with different AI harnesses, why local project access matters, and how an AI canvas can turn code, context, and ideas into one visual workspace.";

const tldr =
  "An AI coding agent can work directly with a software project using tools such as file access and terminal commands. A visual AI canvas adds a persistent workspace for requirements, architecture, research, and implementation context. Drawsy AI Companion connects your web canvas to a supported coding agent running on your computer. You only need one agent. Local project access does not automatically mean the model itself runs offline.";

const sections: ContentSection[] = [
  {
    id: "intro",
    heading: "The code is connected. The rest of the work usually isn’t.",
    body: [
      "AI coding agents changed what “asking for help” looks like. Instead of copying a snippet from chat into an editor, you can point an agent at a project and ask it to understand the codebase, plan a change, edit files, run tools, and iterate when something breaks.",
      "That part is getting better quickly.",
      "What still feels messy for a lot of developers is everything around the code: requirements in one doc, architecture in someone’s head, research in browser tabs, tickets in another tool, and the agent conversation somewhere else entirely.",
      "A useful pattern is emerging: keep a **local AI coding agent** close to your files, and put the thinking work on an **AI canvas** so context stays visible instead of buried in a thread.",
      "This guide explains that workflow — what local coding agents are, how to choose a harness, where a canvas helps, and how Drawsy AI Companion bridges the two without forcing your whole project into a hosted IDE.",
    ],
  },
  {
    id: "what-is-ai-coding-agent",
    heading: "What is an AI coding agent?",
    body: [
      "An AI coding assistant usually helps you write or explain code.",
      "An **AI coding agent** goes further. It can work through a multi-step development task using tools in its environment — not just generate a reply.",
      "Ask something like “understand this project and add authentication,” and a capable agent may need to:",
    ],
    bullets: [
      "Inspect the project structure",
      "Find the existing application architecture",
      "Read relevant files",
      "Decide where authentication belongs",
      "Create a plan",
      "Modify multiple files",
      "Run commands or tests",
      "Review the result and iterate on errors",
    ],
  },
  {
    id: "assistant-vs-agent",
    heading: "Assistant vs agent",
    level: 3,
    body: [
      "Terminal-based agents matter because they sit closer to where you already keep source control, builds, and local tooling.",
      "The short distinction:",
    ],
    bullets: [
      "**Assistant:** “Here is code you could write.”",
      "**Agent:** “I can work through the project and take the steps required to make the change.”",
    ],
  },
  {
    id: "what-is-local",
    heading: "What is a local AI coding agent?",
    body: [
      "A **local AI coding agent** is a coding agent that operates through tools and files on your computer, rather than requiring the whole development loop to live inside a hosted browser environment.",
      "“Local” is easy to over-claim, so be precise.",
      "It does **not** automatically mean the AI model itself runs entirely offline on your machine.",
    ],
    diagram: "local-agent-machine",
    bullets: [
      "Your project files, Git repo, terminal, and agent CLI can stay on your machine.",
      "The agent may still call a hosted model or a local model, depending on how you configure it.",
      "**Runs locally** and **the model runs locally** are not the same claim.",
    ],
  },
  {
    id: "codex-and-opencode",
    heading: "Choosing a local AI harness",
    body: [
      "Two practical examples of this style of workflow are [Codex CLI](https://developers.openai.com/codex/) and [OpenCode](https://opencode.ai/).",
      "Codex is built to operate as a coding agent in development environments. OpenCode is an open-source AI coding agent available through terminal, desktop, and IDE-style experiences, with support for multiple providers and local models — useful when you care about how the agent environment is configured.",
      "Other supported options include Claude Code, Antigravity, DeepSeek Harness, Oh My Pi, and Pi.",
      "For a Drawsy AI Companion setup, the relationship looks like this:",
    ],
    diagram: "companion-bridge",
    bullets: [
      "Install the Companion on your machine.",
      "Install your preferred supported AI harness.",
      "Connect a local project from the Drawsy AI canvas.",
      "One supported agent is enough.",
    ],
  },
  {
    id: "why-canvas",
    heading: "Why put an AI coding agent on a canvas?",
    body: [
      "A terminal is excellent for execution. An editor is excellent for writing and reviewing code. Chat is excellent for short questions.",
      "Software projects are rarely just code. They also include architecture, product requirements, user flows, research notes, screenshots, API docs, database models, bugs, tasks, and design decisions.",
      "Trying to hold all of that in a linear conversation gets expensive — for you and for the agent.",
      "An [AI canvas](/ai-canvas) changes the interaction model. Instead of another prompt stacked on another reply, you can keep the structure of the work visible.",
    ],
    diagram: "chat-vs-canvas",
    bullets: [
      "The canvas holds **context and structure**.",
      "The coding agent can **act** on that context against a real project.",
      "This pattern is showing up beyond Drawsy AI — for example, [Google’s canvas experiences for planning and coding](https://blog.google/products-and-platforms/products/search/ai-mode-canvas-writing-coding/) and [GitHub’s guidance on canvases for work that does not fit linear chat](https://github.blog/ai-and-ml/github-copilot/how-to-build-interactive-experiences-with-canvases/).",
    ],
  },
  {
    id: "fragmented-workflow",
    heading: "The problem with the traditional AI coding workflow",
    body: [
      "Picture an e-commerce feature. Feedback lives in Slack. Requirements sit in Notion. Design is in Figma. Code is in GitHub. The agent runs in a terminal. The architecture discussion happened in yet another chat window.",
      "You become the integration layer.",
      "That creates context switching: read a requirement, open the repo, re-explain the goal to the agent, paste a diagram somewhere else, run the agent, jump back to docs, return to the project.",
      "The agent can be strong and the surrounding workflow can still be fragmented.",
    ],
    diagram: "fragmented-workflow",
  },
  {
    id: "visual-workflow",
    heading: "A visual AI development workflow",
    body: [
      "With a visual workspace, the same project can stay connected as one map instead of six tabs.",
    ],
    diagram: "visual-dev-workflow",
    bullets: [
      "You can see how requirements relate to architecture and implementation.",
      "The canvas does not replace the coding agent.",
      "It gives the agent — and you — a clearer workspace to operate from.",
    ],
  },
  {
    id: "drawsy-companion",
    heading: "Where Drawsy AI Companion fits",
    body: [
      "This is the idea behind [Drawsy AI Companion](/companion).",
      "Companion is a lightweight local runtime that connects the Drawsy AI web canvas to tools already installed on your computer. Your chosen harness handles the agent session and connects to its model provider.",
      "In practice: Drawsy AI stays in the browser for visual work. Companion runs on your machine. A supported local coding agent works with the project folder you choose.",
      "That combination is the product claim worth being clear about: Drawsy AI is the visual workspace around your AI coding agent. Companion is how that workspace reaches your local environment.",
    ],
    diagram: "companion-bridge",
  },
  {
    id: "setup",
    heading: "What the local workflow looks like",
    body: [
      "The setup matches what we document on the Companion page:",
    ],
    bullets: [
      "**1. Install Drawsy AI Companion** for Windows, macOS, or Linux — see [download](/companion#download).",
      "**2. Choose a supported harness.** Examples include [Codex CLI](https://learn.chatgpt.com/docs/codex/cli) or [OpenCode CLI](https://opencode.ai/docs/#install). One is enough.",
      "**3. Start Companion** so it can run in the background.",
      "**4. Open Drawsy AI** in the browser.",
      "**5. Connect your project** and choose the available agent.",
      "**6. Start building** with the canvas and local tools together.",
    ],
  },
  {
    id: "canvas-in-practice",
    heading: "What you can actually do with an AI canvas",
    body: [
      "The interesting part is not drawing boxes for their own sake. The canvas can represent the state of the work.",
      "Start with a product idea — “build a marketplace for independent designers” — then grow connected context: personas, user journey, feature requirements, database model, API architecture, technical plan.",
      "From there, a coding agent can work against the resulting context instead of treating each stage as an isolated chat.",
      "Idea → research → architecture → plan → code becomes one continuous workspace.",
    ],
  },
  {
    id: "use-cases",
    heading: "AI canvas use cases for developers",
    body: [
      "A few patterns show up repeatedly:",
    ],
  },
  {
    id: "use-architecture",
    heading: "1. System architecture",
    level: 3,
    body: [
      "Map frontend, API, auth, database, and storage, then connect implementation details back to the actual project files the agent can touch.",
    ],
  },
  {
    id: "use-planning",
    heading: "2. Product planning",
    level: 3,
    body: [
      "Turn customer feedback → problems → opportunities → features → priorities into a visual board. Useful when founders and PMs need the product story sitting next to implementation.",
    ],
  },
  {
    id: "use-research",
    heading: "3. Research",
    level: 3,
    body: [
      "Collect documentation, notes, links, screenshots, and alternatives into a research map instead of a bookmark pile.",
    ],
  },
  {
    id: "use-debugging",
    heading: "4. Debugging",
    level: 3,
    body: [
      "Keep the investigation visible as it develops, rather than trapping it inside one long chat transcript.",
    ],
    diagram: "debugging-canvas",
  },
  {
    id: "use-design",
    heading: "5. Technical design",
    level: 3,
    body: [
      "Requirement → architecture → components → APIs → database → implementation gives humans and agents a shared picture of the system.",
    ],
  },
  {
    id: "use-agents",
    heading: "6. Working with AI agents",
    level: 3,
    body: [
      "A more advanced workflow treats the canvas as a control surface for agentic work — research, planning, implementation, tests, review — without pretending the canvas replaces developers.",
    ],
    diagram: "agentic-control-surface",
  },
  {
    id: "privacy",
    heading: "Does local mean my data never leaves my computer?",
    body: [
      "No — not automatically. Treat that claim carefully.",
      "A modern AI development workflow usually has several pieces: your local project, Companion, the coding agent, the AI model or provider, and any external connectors.",
      "A local-first setup can keep project files and the local bridge on your machine. Whether prompts or source code are sent to an external model depends on the agent, the provider, your configuration, and the action being performed.",
      "OpenCode, for example, supports hosted providers and local models, so the data path depends on setup. Do not treat “local AI” as a synonym for “offline AI.”",
    ],
  },
  {
    id: "subscription",
    heading: "Do I need a Drawsy AI subscription?",
    body: [
      "You can use Companion with a local coding agent **without a paid Drawsy AI plan**.",
      "That is not the same as “free AI coding with no account anywhere.”",
      "You still need a supported coding agent and whatever model or provider access that agent requires. Companion connects Drawsy AI to that agent — it does not replace model access.",
    ],
  },
  {
    id: "canvas-vs-chat",
    heading: "AI canvas vs AI chat",
    body: [
      "Chat is great for “explain this function.”",
      "A canvas is better when the question is “here is the whole problem — how do these pieces connect?”",
      "As agents take on larger workflows, the shift looks less like better prompts and more like better workspaces: conversation → workspace, prompt → task, chat history → persistent project context.",
      "Google has described canvas as a place for plans and coding work; GitHub has made a similar point that some tasks need visualization and multi-source action rather than a long linear thread.",
    ],
  },
  {
    id: "future",
    heading: "What the workspace around an agent should look like",
    body: [
      "Developers will keep using terminals, IDEs, Git, browsers, docs, issue trackers, and agents. The opportunity is making those systems share context instead of forcing everything through one interface.",
      "An AI coding agent is powerful because it can act. A canvas is powerful because it can organize complexity.",
      "Together, you get a visual workspace where humans can understand the work and agents can help execute it.",
      "The interesting question is no longer only “can AI write code?” It already can. The better question is: **what should the workspace around an AI coding agent look like?**",
    ],
  },
  {
    id: "try-it",
    heading: "Try the workflow",
    body: [
      "If you already use a supported local harness, you do not need to throw away your project, Git habits, or local tools.",
      "Add the canvas layer. Think visually. Bring in context. Let the agent work against the project on your machine.",
      `Open the canvas at ${canvasLink}, or [download Drawsy AI Companion](/companion#download) and follow the [setup steps](/companion#after-install). For related concepts, see [AI coding agents](/ai-coding-agents) and [context engineering for AI agents](/blog/context-engineering-for-ai-agents).`,
    ],
  },
];

const faqs = [
  {
    question: "What is a local AI coding agent?",
    answer:
      "A local AI coding agent operates with a development environment and project resources available on your computer. The exact data flow still depends on the agent and model provider configuration.",
  },
  {
    question: "What is an AI coding agent?",
    answer:
      "An AI coding agent can perform multi-step software tasks using tools such as file access, terminal commands, code editing, and project analysis — not only generate snippets in a chat reply.",
  },
  {
    question: "What is Codex CLI?",
    answer:
      "Codex CLI is OpenAI’s command-line coding agent for working with software projects in a development environment.",
  },
  {
    question: "What is OpenCode?",
    answer:
      "OpenCode is an open-source AI coding agent available through terminal, desktop, and IDE experiences, with support for multiple model providers and local models.",
  },
  {
    question: "Can I use my preferred AI harness with an AI canvas?",
    answer:
      "Yes. A local bridge such as Drawsy AI Companion can connect a web-based visual workspace to a coding agent running on your computer.",
  },
  {
    question: "Do I need more than one AI harness?",
    answer: "No. One supported coding agent is enough.",
  },
  {
    question: "What is an AI canvas?",
    answer:
      "An AI canvas is a visual workspace for organizing ideas, information, plans, diagrams, and other project context while working with AI — especially useful for tasks that do not fit neatly into linear chat.",
  },
  {
    question: "Is an AI canvas the same as an IDE?",
    answer:
      "No. An IDE is primarily for writing, running, and debugging code. An AI canvas sits at a broader level: product thinking, research, architecture, planning, and implementation context.",
  },
  {
    question: "Is Drawsy AI Companion an AI model?",
    answer:
      "No. Drawsy AI Companion connects your web canvas with supported local coding agents and local development resources.",
  },
  {
    question: "Does Drawsy AI Companion install my coding agent?",
    answer:
      "No. You install your preferred coding agent separately. Companion connects Drawsy AI to the agent already on your machine.",
  },
];

const faqMarkdown = [
  "## Frequently asked questions",
  "",
  ...faqs.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
].join("\n");

export const localAiCodingAgentAiCanvasPost: BlogPost = {
  slug,
  title,
  seoTitle: "Local AI Coding Agents and AI Harnesses",
  description,
  tldr,
  publishedAt: "2026-08-23T10:00:00.000Z",
  updatedAt: "2026-08-23T10:00:00.000Z",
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
  readingTimeMinutes: 11,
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
      title: "AI workspace thought leadership",
      description: "From chatbots to context, canvases, and agents.",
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
  markdown: sectionsToMarkdown(title, description, sections, [
    `> **TL;DR:** ${tldr}`,
    "",
    faqMarkdown,
    "## Related reading",
    "",
    "- [/blog/ai-workspace-context-canvas-agents](/blog/ai-workspace-context-canvas-agents)",
    "- [/companion](/companion)",
    "- [/companion#download](/companion#download)",
    "- [/companion#after-install](/companion#after-install)",
    "- [/ai-coding-agents](/ai-coding-agents)",
    "- [/ai-canvas](/ai-canvas)",
    "- [/#use-cases](/#use-cases)",
    "- [/blog/context-engineering-for-ai-agents](/blog/context-engineering-for-ai-agents)",
    `- Start on the canvas: ${canvasLink}`,
  ].join("\n")),
};
