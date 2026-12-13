import { canvasLink, sectionsToMarkdown, type ContentSection } from "@/content/utils";
import type { BlogPost } from "../types";

const slug = "context-engineering-for-ai-agents";
const title = "Context Engineering for AI Agents in Six Steps";
const description =
  "Choose the files, instructions and tools a coding agent needs. Follow six steps to scope a task, preserve decisions and check the result against tests.";

const tldr =
  "Context engineering means choosing what an AI agent sees at each step of a task. Start with the change you want and the test that will prove it works. Give the agent the relevant files, constraints and decisions, then use test results to guide the next step.";

const sections: ContentSection[] = [
  {
    id: "intro",
    heading: "What can a coding agent miss?",
    body: [
      "A coding agent can break a screen when it adds pagination, which divides a long list into pages. Imagine the project list used to return an array. The agent now returns an object containing that array and a page count. The screen that reads the array stops working."
    ]
  },
  {
    id: "what-is-context-engineering",
    heading: "What is context engineering?",
    body: [
      "[Context engineering](/context-engineering) means selecting the information and tools available to an agent as a task unfolds. [Anthropic’s engineering guide](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) explains how to choose relevant information when the model has limited space for it."
    ],
    diagram: "simple-agent"
  },
  {
    id: "agent-context-stack",
    heading: "What does a project agent need to see?",
    level: 3,
    body: [
      "For pagination, show the agent both ends of the request. The server decides which projects to send. The screen that displays the list determines which response shapes still work."
    ],
    diagram: "agent-context-stack"
  },
  {
    id: "vs-prompt-engineering",
    heading: "When should you change the prompt or the context?",
    level: 3,
    body: [
      "Change the prompt when the goal is unclear. Change the context when the agent understands the goal but lacks evidence about the project. For example, the instruction “keep returning an array” belongs in the prompt. A test showing which fields the screen reads belongs in the context."
    ],
    table: {
      headers: [
        "Prompt engineering",
        "Context engineering"
      ],
      rows: [
        [
          "Ask for two pages of results",
          "Provide the ordered sample projects"
        ],
        [
          "Specify the array constraint",
          "Include the code that reads the array"
        ],
        [
          "Ask for proof of correct ordering",
          "Supply the existing test and the latest failure"
        ]
      ]
    }
  },
  {
    id: "why-agents",
    heading: "Why does context change during a task?",
    level: 3,
    body: [
      "A test failure gives [coding agents](/ai-coding-agents) new evidence. If the page renders but repeats a project, the next thing to inspect is the query’s sort order."
    ],
    diagram: "repo-tree"
  },
  {
    id: "five-layers",
    heading: "Five kinds of context to check",
    body: [
      "Use these five questions to diagnose an agent’s mistake. Each question covers a different input to the same pagination task."
    ]
  },
  {
    id: "layer-instructions",
    heading: "1. Instructions — what must stay the same?",
    level: 3,
    body: [
      "Specify the behavior the agent must preserve. For this example, give the agent these constraints before it proposes a change."
    ],
    pre: [
      "Keep the project list response as an array.\nKeep the existing behavior when no page is requested.\nAdd tests for consecutive pages and the original request."
    ]
  },
  {
    id: "layer-knowledge",
    heading: "2. Knowledge — where is the evidence?",
    level: 3,
    body: [
      "Link to the project list handler and the screen that reads its result. If the documentation describes an older version, flag the difference for the owner."
    ]
  },
  {
    id: "layer-memory",
    heading: "3. Memory — which decisions still apply?",
    level: 3,
    body: [
      "Record why the team kept the array response. In this example, an older client still reads that format. Include the condition for revisiting the decision, such as retiring that client."
    ],
    diagram: "decision-memory"
  },
  {
    id: "layer-tools",
    heading: "4. Tools — what can the agent do?",
    level: 3,
    body: [
      "Give the agent a way to read the relevant code and run the list tests. It doesn’t need access to a production database for a test with sample projects."
    ]
  },
  {
    id: "layer-feedback",
    heading: "5. Feedback — what happened?",
    level: 3,
    body: [
      "Return the failed assertion and its inputs. “Page two begins with Birch, which also ends page one” gives the agent a specific overlap to investigate."
    ],
    diagram: "feedback-loop"
  },
  {
    id: "more-isnt-better",
    heading: "What should you leave out?",
    body: [
      "Leave out information that cannot change the implementation or the test. A meeting about the color of project cards can wait. A decision about how to sort projects with identical names matters now."
    ]
  },
  {
    id: "coding-agents",
    heading: "Where can you find a missing constraint?",
    level: 3,
    body: [
      "Look at the change that introduced the current behavior. A reviewer may have recorded why the list sorts by creation time. Verify that the decision still applies before adding it to the task."
    ],
    diagram: "coding-agent-pipeline"
  },
  {
    id: "workflow",
    heading: "How to prepare context in six steps",
    body: [
      "Start with a development copy of a project, access to its tests and permission to inspect the client and server. This worked example uses four fictional projects in a fixed order. Substitute your project’s actual contract before making changes."
    ]
  },
  {
    id: "step-1",
    heading: "Step 1. Define the acceptance test",
    level: 3,
    body: [
      "Write the expected result first. For projects Alder, Birch, Cedar and Dune, a page size of two should return Alder and Birch, then Cedar and Dune. Both responses should be arrays."
    ]
  },
  {
    id: "step-2",
    heading: "Step 2. Identify the files",
    level: 3,
    body: [
      "Find the request handler, the query that orders projects, the client that reads the response and the existing tests. You should be able to trace one project from storage to the screen."
    ]
  },
  {
    id: "step-3",
    heading: "Step 3. Retrieve the relevant evidence",
    level: 3,
    body: [
      "Read the query and the client’s list loop. Give the agent the ordering rule and the fields the client uses. If two projects can share the same sort value, check how the query breaks ties."
    ]
  },
  {
    id: "step-4",
    heading: "Step 4. Separate facts from instructions",
    level: 3,
    body: [
      "Label the observed behavior and the requested change separately. The agent should be able to tell which part of the request is negotiable."
    ],
    pre: [
      "Fact — the client reads an array.\nConstraint — keep the array and the original unpaged request.\nTask — add optional paging and test two consecutive pages."
    ],
    diagram: "facts-constraints"
  },
  {
    id: "step-5",
    heading: "Step 5. Preserve the decision",
    level: 3,
    body: [
      "Write a note beside the test explaining why the response must stay compatible. A future reviewer should be able to identify the dependent client."
    ]
  },
  {
    id: "step-6",
    heading: "Step 6. Validate and report the result",
    level: 3,
    body: [
      "Run the original request and both paged requests against the same four projects. Check that joining the two arrays reproduces the original list in order. If Birch appears twice, give the agent the two results and ask it to inspect where the next page starts."
    ]
  },
  {
    id: "architecture",
    heading: "How should you reuse context?",
    body: [
      "Save the stable instructions and retrieve fresh results on each run. [The VS Code context guide](https://code.visualstudio.com/docs/agents/guides/context-engineering-guide) shows how to organize project guidance in an editor."
    ],
    diagram: "context-builder"
  },
  {
    id: "evaluate",
    heading: "How can you review the handoff?",
    level: 3,
    body: [
      "Ask another developer to check the task before the agent edits files. These checks cover the pagination example."
    ],
    bullets: [
      "Relevance — does each file affect ordering or output?",
      "Coverage — can the agent see both the server and the client?",
      "Freshness — did the test run on the branch under review?",
      "Consistency — does the contract match what the client reads?",
      "Traceability — can a reviewer find the decision about older clients?"
    ]
  },
  {
    id: "future",
    heading: "What if the model still changes the response?",
    level: 3,
    body: [
      "Ask the agent to explain the failing client test before proposing another patch. If it cannot find the consumer, supply the file path and pause edits until it can describe the expected shape."
    ]
  },
  {
    id: "ai-workspaces",
    heading: "When does a shared workspace help?",
    level: 3,
    body: [
      "Use an [AI workspace](/ai-workspace) when several people need the same decision and test evidence. Put the response sample beside the client requirement and link to the current test run."
    ],
    diagram: "workspace-flow"
  },
  {
    id: "takeaway",
    heading: "What should you try on the next task?",
    body: [
      "Pick one failing test. Give the agent the assertion, the code it exercises and the rule you need to preserve. Review the proposed explanation before authorizing a change."
    ]
  }
];

const faqs = [
  {
    question: "Does passing the four-project example prove pagination is correct?",
    answer: "No. Also test empty results, a partial last page and equal sort values. If records can change between requests, agree on how the application should handle that case."
  },
  {
    question: "What if the project has no tests yet?",
    answer: "Save a sample request and its expected response in a development environment. Compare it with the response after the change and use the example to write a regression test."
  },
  {
    question: "Should the agent remember every test run?",
    answer: "Keep the decision and a link to the relevant result. Refresh the output after a code change so old failures do not guide the next edit."
  }
];

const faqMarkdown = [
  "## Frequently asked questions",
  "",
  ...faqs.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
].join("\n");

export const contextEngineeringForAiAgentsPost: BlogPost = {
  slug,
  title,
  seoTitle: "Context Engineering for AI Agents in Six Steps",
  description,
  tldr,
  publishedAt: "2026-08-13T10:00:00.000Z",
  updatedAt: "2026-12-13T15:55:00.000Z",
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
  readingTimeMinutes: 6,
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
      title: "When to use a shared canvas",
      description: "Compare chat and a canvas for a team investigation.",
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
  markdown: sectionsToMarkdown(title, tldr, sections, [
    faqMarkdown,
    "## Related reading",
    "",
    "- [When to use a shared canvas](/blog/ai-workspace-context-canvas-agents)",
    "- [What Is Context Engineering?](/context-engineering)",
    "- [What Are AI Coding Agents?](/ai-coding-agents)",
    "- [Local AI coding agent + AI canvas](/blog/local-ai-coding-agent-ai-canvas)",
    "- [AI workspace overview](/ai-workspace)",
    "- [What Is Connected Context?](/connected-context)",
    `- Start on the canvas: ${canvasLink}`,
  ].join("\n")),
};
