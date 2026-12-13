import {
  canvasLink,
  sectionsToMarkdown,
  type ContentSection,
} from "@/content/utils";
import type { BlogPost } from "../types";

const slug = "ai-workspace-context-canvas-agents";
const title = "The AI Workspace Is Changing: From Chatbots to Context, Canvases, and Agents";
const description =
  "AI is moving beyond chat. Explore how AI workspaces combine context, visual canvases, connected tools, and agents to turn scattered ideas into real work.";

const tldr =
  "Chat is useful, but real work is not a conversation — it is context, decisions, tools, and action. AI workspaces combine visual canvases, connected context, and agents so AI can understand the work instead of only answering prompts. Drawsy AI is that layer: one canvas for thinking, connectors for context, agents for execution, and Companion for local coding workflows. Chat does not disappear — it becomes one interface inside the workspace.";

const sections: ContentSection[] = [
  {
    id: "intro",
    heading: "Real work is not a conversation",
    body: [
      "For the last few years, the default AI interface has been simple: a text chat box. You type. It answers. You ask again.",
      "That loop is useful. It is also incomplete.",
      "A software project is not a conversation. Neither is a product launch, a research program, a design system, or building a company. Real work is a pile of **context, decisions, files, people, tools, relationships, plans, and actions**.",
      "That is why the next wave of AI products looks less like chatbots and more like **workspaces** — places where context stays visible, canvases show structure, and agents can act without forcing every idea through another thread.",
    ],
  },
  {
    id: "chat-problem",
    heading: "The problem with the AI chat interface",
    body: [
      "Picture a new product. You might have customer interviews, requirements, screenshots, competitor research, Figma files, architecture diagrams, GitHub repos, Slack threads, docs, spreadsheets, analytics, roadmap items, code, tasks — and a stack of AI chats.",
      "All of that matters. Your assistant usually sees only what you paste in.",
      "So the workflow becomes a human integration layer:",
    ],
    diagram: "fragmented-chat-copy",
    bullets: [
      "The model may be strong.",
      "The workspace around it is still fragmented.",
      "That fragmentation is the productivity tax.",
    ],
  },
  {
    id: "answers-to-action",
    heading: "AI is moving from answers to action",
    body: [
      "Early generative AI mostly produced answers: write this, explain that, summarize this, generate some code.",
      "The next phase is different. Systems increasingly work with tools, files, apps, and external context.",
      "Instead of “tell me how to fix this,” you can ask: “understand the project, find the problem, plan the fix, implement it, and test it.”",
      "That is the shift from an **AI assistant** toward an **AI agent** — systems that can inspect repositories, call tools, run tests, debug, and patch. Coding agents are becoming a primary development interface, not only autocomplete.",
      "See also: [what AI coding agents are](/ai-coding-agents) and [how local agents meet an AI canvas](/blog/local-ai-coding-agent-ai-canvas).",
    ],
  },
  {
    id: "context-problem",
    heading: "Agents create a new problem: context",
    body: [
      "More capability does not automatically mean better work.",
      "An agent still needs to know what you are building, why, what was already decided, which constraints matter, which files count, which tools to use, what to change, and what to leave alone.",
      "That is why **context** — and [context engineering](/blog/context-engineering-for-ai-agents) — matters more than ever. The prompt is one piece. The **workspace** is the larger design.",
    ],
  },
  {
    id: "prompt-to-context",
    heading: "From prompt engineering to context engineering",
    body: [
      "Compare two requests.",
      "**Request A:** “Build authentication.” That is a prompt.",
      "**Request B:** requirements + architecture + schema + user flows + design + existing auth code + constraints + tests → then build authentication. That is context.",
      "The second system does not always need a smarter model. It needs **better information around the task**.",
      "So the useful product question is not only “how smart is the model?” It is also: **how well does the workspace help the model understand the work?**",
    ],
    diagram: "prompt-vs-context",
  },
  {
    id: "why-canvas",
    heading: "This is where the canvas becomes important",
    body: [
      "Chat is linear. A canvas is spatial. That sounds small. It is not.",
      "A conversation forces sequence: message → response → message → response.",
      "A canvas can hold relationships: research feeding requirements, architecture branching into design and APIs, implementation connecting back to the project.",
      "You can see structure, move pieces, connect them, group them, compare them, and ask AI to work with what is already on the board — the core idea of an [AI canvas](/ai-canvas).",
    ],
    diagram: "chat-vs-canvas",
  },
  {
    id: "canvases-real",
    heading: "AI canvases are becoming a real interface",
    body: [
      "This is not only a Drawsy AI thesis.",
      "[Google’s Canvas in AI Mode](https://blog.google/products-and-platforms/products/search/ai-mode-canvas-writing-coding/) is positioned as a space for longer projects and plans, including coding and interactive tools. [Sheets Canvas](https://workspaceupdates.googleblog.com/2026/08/use-google-sheets-canvas-to-visualize-data.html) turns spreadsheet data into interactive visual apps.",
      "[GitHub has described canvases](https://github.blog/ai-and-ml/github-copilot/how-to-build-interactive-experiences-with-canvases/) as useful when work does not fit a linear conversation — when people need to visualize, combine sources, and act.",
      "Other products are putting coding agents onto visual agent canvases for local workflows. The direction is consistent: **AI is moving from a place you talk to into a place where you work.**",
    ],
  },
  {
    id: "what-is-workspace",
    heading: "What is an AI workspace?",
    body: [
      "A useful definition:",
      "> **An AI workspace is the environment where your context, tools, AI agents, and work come together.**",
      "In practice it usually includes:",
    ],
    diagram: "ai-workspace-layers",
    bullets: [
      "**Context** — docs, notes, research, requirements, conversations",
      "**Visual thinking** — diagrams, flows, maps, plans, relationships",
      "**Connected tools** — GitHub, Notion, Slack, Drive, Jira, Gmail, and more",
      "**AI** — models and agents that can read the workspace",
      "**Execution** — code, prototypes, tasks, plans, outputs",
      "**Local environment** — files, projects, terminals, developer tools",
    ],
  },
  {
    id: "scattered-tools",
    heading: "From scattered tools to one context",
    body: [
      "Most companies already have useful systems. The pain is the gap between them.",
    ],
    diagram: "scattered-tools",
    bullets: [
      "Drawsy AI’s starting point is simple: **your work already exists**.",
      "Bring context together instead of rebuilding it inside every AI conversation.",
      "When the pieces connect, AI gets closer to the environment humans already work in.",
    ],
  },
  {
    id: "many-ways",
    heading: "One canvas. Many ways to think.",
    body: [
      "A canvas is not only “diagramming.” The same surface can hold different kinds of work:",
    ],
    bullets: [
      "**Systems** — architecture, APIs, infrastructure",
      "**Knowledge** — notes, docs, reference",
      "**Research** — sources, findings, comparisons",
      "**Planning** — roadmaps, tasks, priorities",
      "**Design** — flows, wireframes, exploration",
      "**Apps** — prototypes, code, interactive work",
      "**Presentations** — stories, reports, communication",
    ],
  },
  {
    id: "progress",
    heading: "From scattered context to real work",
    body: [
      "A strong AI workspace helps work move forward — not just produce longer chats.",
    ],
    diagram: "progress-not-chat",
    bullets: [
      "The goal is not longer AI conversations.",
      "The goal is **progress**: scattered → understood → structured → action → real work.",
    ],
  },
  {
    id: "then-agent",
    heading: "Then comes the agent",
    body: [
      "A canvas alone is not enough. You still need execution.",
      "Humans hold direction, judgment, and creativity. Agents can explore, implement, and iterate on scoped tasks — with the board as shared context.",
      "That is a healthier division of labor than pretending either side owns the whole job.",
    ],
    diagram: "visual-dev-workflow",
  },
  {
    id: "local-agents",
    heading: "Why local AI agents matter",
    body: [
      "For developers, the workspace gets more interesting when it can reach the machine you already use: project files, Git, terminal, coding agent.",
      "You should not need a brand-new hosted environment just to get AI help. Connect the visual workspace to the environment you already trust.",
      "That is the idea behind [Drawsy AI Companion](/companion).",
    ],
  },
  {
    id: "companion",
    heading: "Drawsy AI Companion: canvas meets your machine",
    body: [
      "Companion is a local runtime that connects the Drawsy AI web canvas to supported coding agents and tools on your computer.",
      "Choose **one supported local AI harness**. Companion bridges the visual workspace to the local project.",
      "Details and setup: [Companion download](/companion#download) and [local AI coding agent + AI canvas](/blog/local-ai-coding-agent-ai-canvas).",
    ],
    diagram: "companion-bridge",
  },
  {
    id: "files-yours",
    heading: "Your files should remain your files",
    body: [
      "Local-first tooling should not force a full project upload just to get help.",
      "A local workflow can let you choose a project on disk and let the local runtime mediate access.",
      "Important precision: **local runtime does not automatically mean the AI model is offline.** Whether prompts or code reach an external model depends on the agent, provider, and configuration.",
      "Good products make that data path understandable — not just a vague “private” badge. Least-privilege access and human approval for sensitive tool actions remain good practice for agent systems.",
    ],
  },
  {
    id: "missing-layer",
    heading: "The workspace is the missing layer",
    body: [
      "Put the pieces together and the picture is not “another chatbot,” “another editor,” or “another project tool.”",
      "It is a layer that connects **thinking → context → AI → execution.**",
    ],
    diagram: "missing-layer",
  },
  {
    id: "for-roles",
    heading: "What this means for different people",
    body: [
      "An AI workspace should not be developer-only. The same canvas can support different workflows:",
    ],
    bullets: [
      "**Developers** — architecture → code → tests → debugging → deploy",
      "**Product managers** — feedback → problems → opportunities → features → priorities → roadmap",
      "**Researchers** — sources → evidence → patterns → insights → recommendations",
      "**Designers** — brief → research → flows → wireframes → UI → prototype",
      "**Founders** — idea → market → customer → product → technology → launch",
    ],
  },
  {
    id: "next-gen",
    heading: "The next generation of AI products won’t just answer",
    body: [
      "The most interesting products will not only win on context-window size or model brand.",
      "They will answer: **what should AI be able to understand, see, access, and act on?**",
      "That is a workspace problem — context, structure, tools, agents, and human control for decisions that matter.",
      "Together, AI starts to feel less like a chatbot and more like a collaborator inside the work.",
    ],
  },
  {
    id: "evolution",
    heading: "From chat interface to work interface",
    body: [
      "The evolution looks roughly like this:",
    ],
    diagram: "interface-evolution",
    bullets: [
      "Chat does not disappear.",
      "Chat becomes **one interface inside the workspace**, not the whole workspace.",
    ],
  },
  {
    id: "context-design",
    heading: "The future may be less about prompting alone",
    body: [
      "Prompt craft still helps: clearer asks, examples, formats.",
      "As agents take actions, another skill rises: **context design** — what the AI should know, access, remember, use, and when a human must approve.",
      "Those questions matter once AI moves from generating text to changing real systems.",
    ],
  },
  {
    id: "productivity",
    heading: "The real AI productivity problem",
    body: [
      "AI can make individuals faster. If the surrounding workflow stays fragmented, the gains leak into context switching.",
      "You can generate code quickly and still spend an hour hunting the right requirement, the latest design, the customer ask, the architecture decision, the current doc version, the agent’s diff, and the review checklist.",
      "The next leap is not only “generate more output.” It is **reduce the distance between context and action.**",
    ],
  },
  {
    id: "drawsy-fits",
    heading: "Where Drawsy AI fits",
    body: [
      "Drawsy AI is built around one line: **one canvas, many ways to think.**",
      "Bring work together. Connect tools. Organize context. Let AI understand it. Use agents when work needs to happen. Keep humans in charge of decisions that matter.",
      "For developers, Companion extends that workspace to the local machine with your preferred supported AI harness. For teams, connectors pull external context onto the board. For product, research, planning, design, and systems work, the canvas is the visual layer for relationships.",
      "The result is not only an AI that answers questions. It is a workspace designed to help turn **ideas into real work.**",
      `Start on the canvas at ${canvasLink}, explore [how to start](/how-to), or open the [AI workspace](/ai-workspace) definition.`,
    ],
  },
  {
    id: "future",
    heading: "The next interface for AI may be the workspace",
    body: [
      "AI can increasingly understand repos, use tools, edit files, prototype, analyze data, work with connected apps, operate coding environments, and collaborate with humans.",
      "Interfaces are evolving from linear chat toward visual, persistent workspaces — which is why Google, GitHub, and others are investing in canvas-style experiences.",
      "**Canvas** gives structure. **Connectors** give access. **Agents** give action. **Humans** give direction and judgment.",
      "That combination is the foundation of the AI workspace — and where this category is heading.",
    ],
  },
];

const faqs = [
  {
    question: "What is an AI workspace?",
    answer:
      "An AI workspace is a digital environment that combines AI with the context, information, tools, and workflows needed for real work — a persistent place to organize information and take action, not only a chat thread.",
  },
  {
    question: "What is an AI canvas?",
    answer:
      "An AI canvas is a visual workspace where people organize information, ideas, plans, relationships, and interactive outputs while working with AI.",
  },
  {
    question: "What is the difference between an AI assistant and an AI agent?",
    answer:
      "An AI assistant typically generates or transforms information in response to requests. An AI agent can use tools and perform multi-step actions toward a goal.",
  },
  {
    question: "What is context engineering?",
    answer:
      "Context engineering is designing the information, tools, permissions, and environment available to an AI system so it can perform a task effectively.",
  },
  {
    question: "What is a local AI coding agent?",
    answer:
      "A local AI coding workflow lets an agent work with a development environment and project resources on your computer. The model itself may still be hosted remotely depending on agent and configuration.",
  },
  {
    question: "What is Drawsy AI Companion?",
    answer:
      "Drawsy AI Companion connects your web canvas to supported coding agents and project files on your computer.",
  },
  {
    question: "Can Drawsy AI work with my local coding agent?",
    answer:
      "Yes. Drawsy AI Companion connects your canvas with supported local coding agents such as Claude Code, Codex CLI, OpenCode, and Pi.",
  },
  {
    question: "Do I need more than one AI harness?",
    answer: "No. One supported coding agent is enough.",
  },
];

const faqMarkdown = [
  "## Frequently asked questions",
  "",
  ...faqs.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
].join("\n");

export const aiWorkspaceContextCanvasAgentsPost: BlogPost = {
  slug,
  title,
  seoTitle: "AI Workspaces: From Chat to Context, Canvases & Agents",
  description,
  tldr,
  publishedAt: "2026-08-23T12:00:00.000Z",
  updatedAt: "2026-08-23T12:40:00.000Z",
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
  hero: "/blog/ai-workspace-context-canvas-agents-v2.webp",
  ogImage: "/blog/ai-workspace-context-canvas-agents-og-v2.jpg",
  heroAlt:
    "Drawsy AI on a laptop — AI workspace canvas with research, strategy, design, code, GitHub, and agents; from chatbots to context, canvases, and agents",
  readingTimeMinutes: 12,
  featured: false,
  sections,
  faqs,
  cta: {
    title: "Try the new way to work",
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
  markdown: sectionsToMarkdown(title, description, sections, [
    `> **TL;DR:** ${tldr}`,
    "",
    faqMarkdown,
    "## Related reading",
    "",
    "- [/ai-workspace](/ai-workspace)",
    "- [/ai-canvas](/ai-canvas)",
    "- [/context-engineering](/context-engineering)",
    "- [/blog/context-engineering-for-ai-agents](/blog/context-engineering-for-ai-agents)",
    "- [/blog/local-ai-coding-agent-ai-canvas](/blog/local-ai-coding-agent-ai-canvas)",
    "- [/companion](/companion)",
    `- Start on the canvas: ${canvasLink}`,
  ].join("\n")),
};
