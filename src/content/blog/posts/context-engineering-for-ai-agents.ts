import { canvasLink, sectionsToMarkdown, type ContentSection } from "@/content/utils";
import type { BlogPost } from "../types";

const slug = "context-engineering-for-ai-agents";
const title = "Context Engineering for AI Agents: How to Give AI the Right Information";
const description =
  "A practical guide to context engineering for AI agents — how to design instructions, knowledge, memory, tools, and feedback so agents make better decisions on real projects.";

const tldr =
  "Context engineering is designing what an AI agent receives — instructions, knowledge, memory, tools, and feedback — so it has the right information, in the right form, at the right time. More context is not automatically better. Relevant, current, consistent context is. Coding agents fail often when they see files but miss decisions, conventions, and constraints that live outside the current diff.";

const sections: ContentSection[] = [
  {
    id: "intro",
    heading: "Strong models still fail with weak context",
    body: [
      "Most people notice agent failures as “the model hallucinated” or “it wrote bad code.” Often the real issue is quieter:",
      "**The agent did not have the information a careful engineer would have checked first.**",
      "Stale docs. Wrong files. A truncated repo view. No record of why the team rejected an approach two years ago. Tool output dumped in without meaning. Any of that can push a capable model into a confident wrong turn.",
      "[Context engineering](/context-engineering) is the craft of designing that information environment — not polishing one magic prompt.",
      "The goal is not to feed the agent everything. The goal is to feed it **what matters for this task**.",
    ],
  },
  {
    id: "what-is-context-engineering",
    heading: "What is context engineering?",
    body: [
      "Context engineering means deciding **what an AI agent should see, how that information should be structured, and when it should arrive**.",
      "A toy agent can look almost trivial:",
    ],
    diagram: "simple-agent",
  },
  {
    id: "agent-context-stack",
    heading: "What a real project agent needs",
    level: 3,
    body: [
      "On a real product, the model is only one part of the system. The surrounding stack — project context, memory, tools, documents, decisions, tool results — decides what the model can actually reason about.",
    ],
    diagram: "agent-context-stack",
  },
  {
    id: "vs-prompt-engineering",
    heading: "Context engineering vs prompt engineering",
    body: [
      "Prompt engineering asks: **how should I phrase the instruction?** Example: “Review this function and explain the bug.”",
      "Context engineering asks: **what should the model already know before it reviews that function?**",
      "Often that means callers, schema, API contracts, tests, recent commits, architecture decisions, error logs, project conventions, and the user’s real goal.",
      "Prompts still matter. For multi-step agents, the context pipeline becomes system design.",
    ],
    table: {
      headers: ["Prompt engineering", "Context engineering"],
      rows: [
        ["How should I instruct the model?", "What should the model know?"],
        ["Focuses on wording", "Focuses on the information environment"],
        ["Usually one interaction", "Can span a whole workflow"],
        ["Prompt text", "Retrieval, memory, tools, state, instructions"],
        ['"What should I ask?"', '"What should the agent access?"'],
      ],
    },
  },
  {
    id: "why-agents",
    heading: "Why context matters more for AI agents",
    body: [
      "A chatbot can sometimes answer from general knowledge. An agent has to pursue a goal: inspect, choose a tool, act, read the result, update the plan, act again, validate.",
      "Every step creates or consumes context.",
      'Ask a coding agent: “Add authentication.” That sentence is not enough to do the work safely.',
      "It needs the repo shape — frontend, backend, database, auth, routes, tests, env, deploy — plus which provider you already use, how sessions work, which routes are protected, security conventions, deploy constraints, and past architecture decisions.",
      "Without that, you get code that looks fine and still breaks the system. That is a common failure mode for [AI coding agents](/ai-coding-agents) that only see a thin slice of the codebase.",
    ],
    diagram: "repo-tree",
  },
  {
    id: "five-layers",
    heading: "Five layers of useful agent context",
    body: [
      "There is no single universal architecture. These five layers are a practical map when you are designing agent systems — or when you are trying to debug why an agent went sideways.",
    ],
  },
  {
    id: "layer-instructions",
    heading: "1. Instructions",
    level: 3,
    body: [
      "Role, task, constraints, output shape, safety rules, project conventions.",
      "For a coding agent, that can look like:",
    ],
    pre: [
      `Follow the existing TypeScript conventions.
Do not introduce a new authentication library.
Run the existing test suite after changes.
Do not modify database migrations unless required.`,
    ],
    bullets: ["Instructions set boundaries. They are not the whole project truth."],
  },
  {
    id: "layer-knowledge",
    heading: "2. Knowledge",
    level: 3,
    body: [
      "Docs, repos, APIs, databases, files, search results, retrieved notes — anything that describes the world the agent is changing.",
      "**Relevance beats volume.** Dumping the whole knowledge base into the window rarely helps. The system has to find what matters for this task. That is the core of [connected context](/connected-context).",
    ],
  },
  {
    id: "layer-memory",
    heading: "3. State and memory",
    level: 3,
    body: [
      "Some facts should survive across runs. Example: the team already chose PostgreSQL because analytics depends on it.",
      "That one decision is often more valuable than another generic explanation of PostgreSQL. Good memory keeps what stays useful — not everything that ever happened.",
    ],
    diagram: "decision-memory",
  },
  {
    id: "layer-tools",
    heading: "4. Tools",
    level: 3,
    body: [
      "GitHub, databases, APIs, filesystems, browsers, terminals, deploys, observability — tools expand what an agent can do.",
      "They also expand what the agent must understand: when to use a tool, what inputs it accepts, what the output means, and what permissions are allowed. A powerful tool with weak context still produces weak results.",
    ],
  },
  {
    id: "layer-feedback",
    heading: "5. Execution feedback",
    level: 3,
    body: [
      "After the agent acts, reality talks back: failing tests, error logs, lint output, diff review notes.",
      "That feedback should enter the next step’s context. Long-running agents need this loop more than chatbots do.",
    ],
    diagram: "feedback-loop",
  },
  {
    id: "more-isnt-better",
    heading: "More context is not always better",
    body: [
      "Suppose you ask an agent to fix a login bug and hand it the entire repo, every issue, a year of Slack, all logs, every deploy, the full docs site, and hundreds of old chats.",
      "Technically that is **more** context. Practically it is often a worse problem: noise, stale claims, contradictions, duplicates, and cost.",
      "A tighter pack — login service, auth middleware, related model, recent auth commit, failing test, current error — is smaller and usually stronger.",
      "Context engineering is not “max out the window.” It is **select and structure the right context.**",
    ],
  },
  {
    id: "coding-agents",
    heading: "Context engineering for coding agents",
    body: [
      "Software hides decisions. A teammate may know: “We don’t use that service here — it raced two years ago.” That fact might live in an old PR, an ADR, Slack, a comment, or someone’s head. The current file may never say it.",
      "An agent that only reads today’s code can miss the constraint and “improve” the system in the wrong direction.",
      "A stronger coding-agent context looks more like a pipeline than a paste dump:",
    ],
    diagram: "coding-agent-pipeline",
    bullets: [
      "Do not expose the entire history of the project by default.",
      "Expose the history that explains why the system looks the way it does now.",
    ],
  },
  {
    id: "workflow",
    heading: "A practical workflow you can use today",
    body: [
      "If you are building or steering an agent, start with the task — not the model brand.",
    ],
  },
  {
    id: "step-1",
    heading: "Step 1 — Define the task",
    level: 3,
    body: [
      "Make the goal specific enough to verify.",
      'Weak: “Improve the application.” Stronger: “Add pagination to `/api/projects` without changing the existing response shape.”',
    ],
  },
  {
    id: "step-2",
    heading: "Step 2 — Identify required context",
    level: 3,
    body: [
      "Ask what an experienced engineer would open before editing:",
    ],
    pre: [
      `API implementation
Database query
Existing response type
Frontend consumer
Tests
Pagination conventions`,
    ],
  },
  {
    id: "step-3",
    heading: "Step 3 — Retrieve only what is relevant",
    level: 3,
    body: [
      "Skip “load everything.” Prefer semantic retrieval, keyword search, metadata filters, repo structure, dependency edges, and task-specific routing.",
    ],
  },
  {
    id: "step-4",
    heading: "Step 4 — Separate facts from instructions",
    level: 3,
    body: [
      "Agents handle mixed soup poorly. Keep facts, constraints, and the task distinct so the model can weight them correctly.",
    ],
    diagram: "facts-constraints",
  },
  {
    id: "step-5",
    heading: "Step 5 — Preserve important decisions",
    level: 3,
    body: [
      "When a decision matters, store the decision, why it was made, what it affects, and what it replaces. Future agents should not re-litigate settled architecture every run.",
    ],
  },
  {
    id: "step-6",
    heading: "Step 6 — Validate, then feed the result back",
    level: 3,
    body: [
      "Generation is not the end. For engineering work: plan → implement → test → inspect failures → update context → fix → validate. The validation result becomes context for the next move.",
    ],
  },
  {
    id: "architecture",
    heading: "Treat context as a pipeline",
    body: [
      "A useful mental model for many AI apps:",
      "**Context is a pipeline, not a text box.**",
    ],
    diagram: "context-builder",
  },
  {
    id: "evaluate",
    heading: "How to tell if your context is good",
    body: [
      "Before you send a pack of context to an agent, run a fast checklist:",
    ],
    bullets: [
      "**Relevant?** Does this help with the current task?",
      "**Sufficient?** Can a careful engineer decide with this information?",
      "**Current?** Could any of it be outdated?",
      "**Consistent?** Are sources or instructions fighting each other?",
      "**Traceable?** Do you know where the critical facts came from?",
    ],
  },
  {
    id: "future",
    heading: "Bigger models do not replace better context",
    body: [
      "As models improve, more of the hard work moves outward — from “how smart is the model?” to “what did we give it to work with?”",
      "A strong model with poor context still makes bad calls. A weaker model with sharp context can often outperform it on a real codebase.",
      "That is why context engineering belongs next to model choice when you care about reliable agents.",
    ],
  },
  {
    id: "ai-workspaces",
    heading: "Where AI workspaces help",
    body: [
      "An [AI workspace](/ai-workspace) is one way to keep the right pieces next to each other: ideas, docs, code links, decisions, diagrams, and agent work — instead of scattering them across Slack, Notion, GitHub, whiteboards, and chat.",
      "The point is not “give AI more stuff.” It is make relationships visible so both humans and agents can use them.",
      "On Drawsy AI, that often looks like idea → architecture → documentation → code → decisions → AI → implementation on one board. If you are pairing that visual layer with local coding agents such as Codex CLI or OpenCode, read [how to use a local AI coding agent with an AI canvas](/blog/local-ai-coding-agent-ai-canvas).",
      `Try the canvas at ${canvasLink}, skim [how to start](/how-to), or see [Drawsy AI agents](/agents) when you want AI that works with the board — not beside it.`,
    ],
    diagram: "workspace-flow",
  },
  {
    id: "takeaway",
    heading: "Takeaway",
    body: [
      "Context engineering is not the hunt for a perfect prompt. It is designing the **information environment around an AI system**.",
      "For agents, that environment usually includes instructions, project knowledge, retrieval, memory, tools, tool results, constraints, and execution feedback.",
      "**Give the agent what it needs, when it needs it, in a form it can use.**",
      "As agents take on longer work, that design choice can matter as much as the model itself.",
    ],
  },
];

const faqs = [
  {
    question: "What is context engineering?",
    answer:
      "Context engineering is deciding what information an AI agent should receive, how it should be structured, and when it should be provided — including instructions, knowledge, memory, tools, and execution feedback.",
  },
  {
    question: "How is context engineering different from prompt engineering?",
    answer:
      "Prompt engineering focuses on how you instruct the model. Context engineering focuses on the information environment around the model: retrieval, memory, tools, state, and constraints across a workflow.",
  },
  {
    question: "Why do coding agents need better context?",
    answer:
      "Software systems carry implicit decisions — old PRs, ADRs, Slack threads, conventions — that may not appear in the current file. Without that context, agents can write plausible code that is wrong for the real system.",
  },
  {
    question: "Is more context always better?",
    answer:
      "No. Irrelevant, stale, duplicated, or contradictory information can make the task harder. Good context engineering selects and structures what matters for the current task.",
  },
  {
    question: "What are the main layers of agent context?",
    answer:
      "A practical map is instructions, knowledge, state/memory, tools, and execution feedback. Real systems may combine these layers differently, but each answers a different failure mode.",
  },
];

const faqMarkdown = [
  "## Frequently asked questions",
  "",
  ...faqs.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
].join("\n");

export const contextEngineeringForAiAgentsPost: BlogPost = {
  slug,
  title,
  seoTitle: "Context Engineering for AI Agents: A Practical Guide",
  description,
  tldr,
  publishedAt: "2026-08-13T10:00:00.000Z",
  updatedAt: "2026-08-23T10:00:00.000Z",
  authorSlug: "shivam-nimbalkar",
  reviewedBy: "Drawsy AI engineering team",
  category: "AI Agents",
  tags: [
    "AI Agents",
    "Context Engineering",
    "AI Development",
    "Developer Tools",
    "AI Coding",
    "LLMs",
  ],
  keywords: [
    "context engineering for AI agents",
    "context engineering",
    "AI agent context",
    "context management for AI agents",
    "AI agent memory",
    "AI coding agent context",
    "context engineering vs prompt engineering",
    "AI agents",
    "agent context",
    "AI coding agents",
    "codebase context",
  ],
  coverTitle: "Better context",
  hero: "/blog/context-engineering-for-ai-agents-cover.svg",
  ogImage: "/blog/context-engineering-for-ai-agents-cover.png",
  heroAlt: "A magnifying glass follows a line through a signal, illustrating context selection for AI agents.",
  readingTimeMinutes: 10,
  featured: false,
  sections,
  faqs,
  cta: {
    title: "See context on a visual workspace",
    description:
      "Keep requirements, architecture, and decisions next to the work — then connect agents when you are ready.",
    primaryLabel: "Start building free",
    primaryHref: canvasLink,
    secondaryLabel: "Read the local agent + canvas guide",
    secondaryHref: "/blog/local-ai-coding-agent-ai-canvas",
  },
  relatedSlugs: [
    "ai-workspace-context-canvas-agents",
    "local-ai-coding-agent-ai-canvas",
  ],
  relatedPages: [
    {
      title: "AI workspace thought leadership",
      description: "From chatbots to context, canvases, and agents.",
      href: "/blog/ai-workspace-context-canvas-agents",
    },
    {
      title: "What Is Context Engineering?",
      description: "Canonical definition of context engineering as a discipline.",
      href: "/context-engineering",
    },
    {
      title: "What Are AI Coding Agents?",
      description: "How coding agents use repository and project context.",
      href: "/ai-coding-agents",
    },
    {
      title: "Local AI coding agent + AI canvas",
      description: "How local AI harnesses connect to a visual workspace.",
      href: "/blog/local-ai-coding-agent-ai-canvas",
    },
    {
      title: "What Is Connected Context?",
      description: "Why linking tools and decisions matters for grounded AI.",
      href: "/connected-context",
    },
  ],
  markdown: sectionsToMarkdown(title, description, sections, [
    `> **TL;DR:** ${tldr}`,
    "",
    faqMarkdown,
    "## Related reading",
    "",
    "- [/blog/ai-workspace-context-canvas-agents](/blog/ai-workspace-context-canvas-agents)",
    "- [/context-engineering](/context-engineering)",
    "- [/ai-coding-agents](/ai-coding-agents)",
    "- [/blog/local-ai-coding-agent-ai-canvas](/blog/local-ai-coding-agent-ai-canvas)",
    "- [/ai-workspace](/ai-workspace)",
    "- [/connected-context](/connected-context)",
    `- Start on the canvas: ${canvasLink}`,
  ].join("\n")),
};
