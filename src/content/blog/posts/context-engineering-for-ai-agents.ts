import { canvasLink, sectionsToMarkdown, type ContentSection } from "@/content/utils";
import type { BlogPost } from "../types";

const slug = "context-engineering-for-ai-agents";
const title = "Context Engineering for AI Agents in Six Steps";
const description =
  "Build a context brief for a coding agent in six steps. Use a pagination example to catch broken clients, missing records and duplicate results.";

const tldr =
  "Context engineering means choosing the instructions, evidence, tools and feedback an AI agent gets for a task. Start with a behavior the agent must preserve. Give it a way to check that behavior before you ask it to change the code.";

const sections: ContentSection[] = [
  {
    id: "intro",
    previousIds: [
      "what-is-context-engineering",
      "vs-prompt-engineering",
      "why-agents",
      "coding-agents"
    ],
    heading: "The pagination change that breaks an old client",
    body: [
      "Show the coding agent who reads the project list before asking it to split results into pages. Suppose the agent returns an object with a list of items and a page count. The new screen works. An older client still calls `.map()` on the response and fails because it expects an array.",
      "You could refine the prompt with more detail about page sizes. The missing piece is a caller the agent has never seen. A link to that caller and a test for the old response shape make the compatibility requirement concrete.",
      "Prompt engineering shapes the request. [Context engineering](/context-engineering) also covers what the agent can retrieve as it works. [Anthropic’s engineering guide](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) describes the tradeoffs in selecting that information as a task progresses."
    ]
  },
  {
    id: "five-layers",
    previousIds: [
      "agent-context-stack",
      "layer-instructions",
      "layer-knowledge",
      "layer-memory",
      "layer-tools",
      "layer-feedback",
      "more-isnt-better"
    ],
    heading: "What belongs in the brief?",
    body: [
      "Include information that changes a decision or helps the agent detect a mistake. For the project list, one production caller is more useful than a folder full of abandoned interface sketches. Keep the rest available for a specific follow-up."
    ],
    table: {
      headers: [
        "Input",
        "Example for the project list"
      ],
      rows: [
        [
          "Instruction",
          "Keep the response an array."
        ],
        [
          "Evidence",
          "The current handler and the older client that reads the array."
        ],
        [
          "Prior decision",
          "An unpaged request must return every project the caller can access."
        ],
        [
          "Tools",
          "Read the relevant files and run the project tests locally."
        ],
        [
          "Feedback",
          "Compare project identifiers (IDs) across pages with the full authorized list."
        ]
      ]
    }
  },
  {
    id: "workflow",
    previousIds: [
      "architecture",
      "ai-workspaces"
    ],
    heading: "Six steps for a compatible change",
    body: [
      "Start with a development copy of the endpoint, the legacy client and permission to create test records. Use a small, fixed dataset for the first check. In this example, a user can see four projects called Alder, Birch, Cedar and Dune. The endpoint already sorts by name. Keep the data unchanged during the test so a missing record has a clear explanation."
    ]
  },
  {
    id: "step-1",
    heading: "1. Define the result",
    body: [
      "Write down what each caller should receive. With a page size of two, page one should contain Alder and Birch. Page two should contain Cedar and Dune. A request without pagination should still return an array of all four."
    ],
    level: 3
  },
  {
    id: "step-2",
    heading: "2. Find the code that sets the rules",
    body: [
      "Trace one request from the old client to the handler and its database query. Include the existing permission filter. Applying that filter after pagination could leave a short page even when the user has more projects to see."
    ],
    level: 3
  },
  {
    id: "step-3",
    heading: "3. Resolve conflicts in the evidence",
    body: [
      "Document the response contract before editing. If a design sketch shows a page count but the client expects an array, record which requirement governs this change. Here the team keeps the array and defers the count. Ask the owner before proceeding if nobody has made that decision."
    ],
    level: 3
  },
  {
    id: "step-4",
    heading: "4. Ask for a plan before edits",
    body: [
      "Give the agent read access to the files you identified and ask it to flag any change that would force an update to the old client.",
      "“Read the project list handler, its query and the legacy caller. Propose optional page and page size parameters. Preserve the array, permission filter and unpaged behavior. Show where you would add tests. Stop if this requires a client change.”"
    ],
    level: 3
  },
  {
    id: "step-5",
    heading: "5. Run the old and new requests",
    body: [
      "Review the plan, then let the agent make the scoped change in a development branch. Run the existing client test and the two page requests. Check the IDs as well as the lengths. Two pages of two items can still omit Dune.",
      "Repeat the test with an empty list and then with three visible projects. Expect an empty array in the first case and one item on the second page in the other."
    ],
    level: 3
  },
  {
    id: "step-6",
    heading: "6. Turn a failure into a regression test",
    body: [
      "Add a failing test for a repeated project. Suppose the second page returns Birch and Cedar. For one-based page numbers, the offset should be `(page - 1) * pageSize`. On page two the query must skip two rows. Check the actual query before attributing the duplicate to the offset.",
      "Now give two projects the same name. Use a unique tie-breaker such as `ORDER BY name, id`. [PostgreSQL’s documentation](https://www.postgresql.org/docs/current/queries-limit.html) explains why a limited query needs a predictable order. Keep both tests so the next change has to handle ties too."
    ],
    level: 3
  },
  {
    id: "evaluate",
    previousIds: [
      "future",
      "takeaway"
    ],
    heading: "Keep the evidence that catches mistakes",
    body: [
      "Test the paginated project list with a hidden project sorted between Alder and Birch. Page one should still contain Alder and Birch. Compare the full set of visible IDs before and after adding the hidden project. If they change, give the agent the failing case and the permission rule before adding more background.",
      "Save the compatibility test in the repository. If you also use a [shared canvas](/blog/ai-workspace-context-canvas-agents), link the test beside the decision to defer the count. A future developer can then find both the reason and the executable check."
    ]
  }
];

const faqs = [
  {
    question: "Will a stable sort prevent duplicates if projects change between requests?",
    answer: "No. An insert before the current offset can move a row onto the next page. For a changing list, decide whether readers need a snapshot or a cursor and test concurrent edits separately."
  },
  {
    question: "How do I compare two versions of a brief?",
    answer: "Use the same repository revision, model, permissions and fixtures. Run each brief in fresh sessions and compare failed checks and manual corrections across runs. A single successful run is weak evidence."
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
  updatedAt: "2026-12-17T17:12:30.000Z",
  authorSlug: "shivam-nimbalkar",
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
  readingTimeMinutes: 5,
  featured: false,
  sections,
  faqs,
  cta: {
    title: "Build a brief for your next change",
    description:
      "Pair one requirement with the code that depends on it and a test that would catch a regression.",
    primaryLabel: "Start building free",
    primaryHref: canvasLink,
    secondaryLabel: "Read the local agent guide",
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
      description: "How to choose what an agent needs for a task.",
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
