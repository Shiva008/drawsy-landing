import { siteConfig } from "@/config/site";

export const companionPageMeta = {
  title: "Drawsy AI Companion — Connect Your AI Harness",
  description:
    "Connect your preferred AI harness to your Drawsy AI canvas and local project files. Get Companion free for Windows, macOS, or Linux.",
  keywords: [
    "Drawsy AI Companion",
    "AI harnesses",
    "local coding agents",
    "local AI",
    "Drawsy AI canvas",
    "Microsoft Store",
  ],
} as const;

export const companionLanding = {
  eyebrow: "Drawsy AI Companion",
  title: "Bring your local AI into Drawsy AI.",
  titleAccent: "local AI",
  subtitle:
    "Use Drawsy AI free with Companion. It connects the AI you already use to the files on your computer.",
  installHint: "Install Companion on your computer, then open Drawsy AI.",
  learnMore: "Setup guide",
} as const;

export const companionHero = {
  eyebrow: "Drawsy AI Companion",
  titleLead: "Use the AI you",
  titleAccent: "already have.",
  subtitle:
    "Connect your preferred AI harness to your Drawsy AI canvas, local files, and code. Get started for free with Companion.",
  secondaryCta: "Steps after install",
  primaryCtaUnknown: "Choose how to install",
} as const;

export const companionDownload = {
  eyebrow: "Download",
  title: "Install Companion",
  titleForPlatform: "Install on",
  subtitle:
    "Desktop app, one terminal command, or a prompt for your AI agent — pick what fits you.",
  subtitleUnknown:
    "Choose your system below — we’ll show the right installer and command.",
  desktopCardTitle: "Desktop app",
  desktopCardTitleForYou: "For your computer",
  desktopRecommendedBadge: "Recommended",
  terminalCardTitle: "Terminal install",
  terminalCardDescription:
    "One copy-paste command — if you are comfortable in PowerShell or Terminal.",
  terminalSkipHint:
    "Skip this if you used the Store or download button above.",
  windowsDirectHint:
    "Direct EXE is unsigned — Windows SmartScreen may warn. Microsoft Store is recommended for most people.",
  otherPlatformPrompt: "Not on this system?",
  choosePlatformHint: "Select Windows, macOS, or Linux to see install options.",
  cliOptionalSummary:
    "Optional: Node CLI for a windowless service (Node 22+)",
  cliOptionalDescription:
    "For a background service on your computer, use Node.js 22+ and an existing package manager. Choose either the desktop app or the CLI. They share the same local connection.",
  agentPromptEyebrow: "AI agent",
  agentPromptHeading: "Copy a setup prompt",
  agentPromptLead:
    "Paste the prompt into an agent that can run terminal commands on this computer. It will install Companion and verify the setup.",
  agentPromptCompat:
    "Needs an agent that can run terminal commands locally (not a remote or CI machine).",
  agentPromptBarLabel: "System prompt",
  agentPromptCopy: "Copy prompt",
  agentPromptCopied: "Copied",
  agentPromptCopyFailed: "Copy failed",
  agentPromptAfterCopyTitle: "Next:",
  agentPromptAfterCopySteps: [
    "Open an agent that can run local commands",
    "Paste the full prompt and send it",
    "Approve terminal commands when the agent asks",
    "When it reports success, open Drawsy AI and start a canvas",
  ] as const,
} as const;

/** Bottom of /companion — answers not covered by install + next steps (replaces duplicate “how it works” board). */
export const companionHelp = {
  eyebrow: "Help",
  titleAccent: "New Here?",
  title: "Check this before you install",
  subtitle: "The short version, if you’re new here.",
  summaryTitle: "Summary",
  faqTitle: "Frequently Asked",
  faqTitleAccent: "Questions",
  benefitsTitle: "Benefits",
  valueTitle: "Drawsy AI is free for this. Your AI stays where it already is.",
  valueLead:
    "Drawsy AI Companion is a free desktop app. It connects your canvas to the AI harness you use and the project files you choose.",
  valuePoints: [
    "Choose any supported AI harness. One is enough to get started.",
    "You pick a folder. Companion does not upload your whole computer.",
    "You can start for free. Drawsy AI Pro adds cloud sync, shared boards, and invites.",
  ],
  items: [
    {
      question: "What do I pay Drawsy AI for?",
      answer:
        "Optional Pro features: cloud sync for canvases, presentation and Kanban sync, inviting people to boards, and cloud comments. Local canvas and Companion stay on the free plan.",
      links: [{ label: "See pricing", href: "/pricing" }],
    },
    {
      question: "Can I use my existing AI subscription?",
      answer:
        "Yes, if your chosen harness supports it. Companion is free. Your provider’s sign-in requirements, usage limits, and charges still apply.",
    },
    {
      question: "Do I need more than one AI harness?",
      answer:
        "No. Install and sign in to one supported harness on the computer running Companion. If you already use one, you can keep it.",
    },
    {
      question: "Which AI harnesses can I use with Companion?",
      answer:
        "Local options include Claude Code, Codex, Antigravity, DeepSeek Harness, Oh My Pi, OpenCode, and Pi. Availability depends on your operating system and installed tools.",
    },
    {
      question: "Can I switch between harnesses?",
      answer:
        "Yes. Choose another available harness in the canvas. For local work, first set up that harness on your computer and check its permissions.",
    },
    {
      question: "Can I use Drawsy AI without Companion?",
      answer:
        "Yes. You can use the web canvas and hosted Sparx without installing Companion. Install Companion to work with local tools and files.",
    },
    {
      question: "How does Cloud Workspace differ from Companion?",
      answer:
        "Companion connects to tools on your computer. Cloud Workspace runs your agent in a separate cloud environment. Its options include Claude Code, Codex, Grok Build, Cursor, Oh My Pi, OpenCode, and Pi.",
    },
    {
      question: "Can I install on a remote server or in CI?",
      answer:
        "No. Companion must run on the same computer where you use the browser and keep your project files. SSH-only or cloud VMs are not supported for the normal flow.",
    },
    {
      question: "Store, direct download, or terminal, which should I pick?",
      answer:
        "Most people: Microsoft Store on Windows, or the direct DMG/AppImage on Mac/Linux. Terminal and the AI agent prompt are for developers; the optional Node CLI is for headless setups only.",
    },
    {
      question: "What can Companion see on my computer?",
      answer:
        "You choose the project folder to connect. Companion runs locally. Your harness may have additional permissions and may send selected context to its model provider.",
    },
  ],
} as const;

/** Section `#after-install` — single walkthrough; no duplicate CTAs (see steps 4–6). */
export const companionConnect = {
  eyebrow: "Next",
  title: "Use Drawsy AI with Companion",
  subtitle:
    "Set up one supported AI harness on the computer where you installed Companion.",
  openDrawsy: "Open Drawsy AI",
  openDrawsyHref: siteConfig.appUrl,
  backToInstall: "Need to install Companion?",
} as const;

export const codexCliInstallUrl = "https://learn.chatgpt.com/docs/codex/cli";
export const openCodeInstallUrl = "https://opencode.ai/docs/#install";

/** Shown under Setup — assumes Companion install from Download or Setup above */
export const companionAfterInstallSteps = [
  {
    step: "1",
    name: "Choose your AI harness",
    description:
      "Use a supported local harness you already have, or try one of these examples.",
    icon: "/assets/companion/steps/terminal.png",
    links: [
      { label: "Codex CLI", href: codexCliInstallUrl },
      { label: "OpenCode CLI", href: openCodeInstallUrl },
    ],
  },
  {
    step: "2",
    name: "Companion running",
    description:
      "Companion should be open after install. If not, launch it from your apps — it stays in the background.",
    icon: "/assets/companion/steps/monitor.png",
  },
  {
    step: "3",
    name: "Open Drawsy AI",
    description: "Sign in on Drawsy AI Web if needed, then open or create a canvas:",
    icon: "/assets/companion/steps/drawsy.png",
    links: [{ label: "Drawsy AI Web", href: siteConfig.appUrl }],
  },
  {
    step: "4",
    name: "Connect a project",
    description: "Choose a local folder on this computer.",
    icon: "/assets/companion/steps/folder.png",
  },
  {
    step: "5",
    name: "Start building",
    description:
      "Ask your chosen harness to plan or build with the project files you connected.",
    icon: "/assets/companion/steps/sparkles.png",
  },
] as const;

export function companionStructuredData() {
  const pageUrl = `${siteConfig.url}/companion`;
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: companionHelp.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text:
          "links" in item && item.links[0]
            ? `${item.answer} ${item.links[0].label}: ${siteConfig.url}${item.links[0].href}`
            : item.answer,
      },
    })),
  };
  const software = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Drawsy AI Companion",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Windows, macOS, Linux",
    url: pageUrl,
    description: companionPageMeta.description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
  return [software, faq];
}
