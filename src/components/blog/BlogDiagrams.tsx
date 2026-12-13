import type { ReactNode } from "react";
import {
  Bot,
  Brain,
  Bug,
  Database,
  FileCode2,
  FolderTree,
  GitBranch,
  Layers3,
  LayoutDashboard,
  MemoryStick,
  Monitor,
  Sparkles,
  Terminal,
  User,
  Wrench,
} from "lucide-react";

function FlowArrow() {
  return (
    <div className="flex justify-center py-1.5" aria-hidden>
      <div className="h-5 w-px bg-orange-600/35" />
    </div>
  );
}

function FlowCard({
  label,
  tone = "neutral",
  icon: Icon,
}: {
  label: string;
  tone?: "neutral" | "purple" | "cyan" | "green" | "amber";
  icon?: typeof Bot;
}) {
  const tones = {
    neutral: "border-orange-100 bg-white text-text-primary",
    purple: "border-orange-600/30 bg-orange-50 text-text-primary",
    cyan: "border-[#C5D9F5] bg-[#F3F7FD] text-text-primary",
    green: "border-[#C8EBD9] bg-[#F2FBF6] text-text-primary",
    amber: "border-[#EBD9C4] bg-[#FBF6F0] text-text-primary",
  } as const;

  return (
    <div
      className={`mx-auto flex w-full max-w-[280px] items-center justify-center gap-2 squircle rounded-[12px] border-2 px-4 py-2.5 text-[13px] font-medium ${tones[tone]}`}
    >
      {Icon ? <Icon className="size-3.5 shrink-0 opacity-80" strokeWidth={1.7} /> : null}
      {label}
    </div>
  );
}

function DiagramShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <figure
      className="mt-5 overflow-hidden squircle rounded-[16px] border-2 border-orange-100 bg-orange-50/50 p-4 sm:p-5"
      aria-label={title}
    >
      {children}
    </figure>
  );
}

function SimpleAgentFlow() {
  return (
    <DiagramShell title="Simple agent flow">
      <div className="flex flex-col items-center py-2">
        <FlowCard label="User request" tone="purple" icon={User} />
        <FlowArrow />
        <FlowCard label="System instructions" tone="cyan" icon={FileCode2} />
        <FlowArrow />
        <FlowCard label="LLM" tone="purple" icon={Bot} />
        <FlowArrow />
        <FlowCard label="Answer" tone="green" icon={Sparkles} />
      </div>
    </DiagramShell>
  );
}

function AgentContextStack() {
  return (
    <DiagramShell title="Agent context stack">
      <div className="flex flex-col items-center py-2">
        <FlowCard label="User request" tone="purple" icon={User} />
        <FlowArrow />
        <FlowCard label="Agent instructions" tone="cyan" icon={FileCode2} />
        <FlowArrow />
        <div className="grid w-full max-w-[520px] gap-2 sm:grid-cols-3">
          <FlowCard label="Project context" tone="amber" icon={FolderTree} />
          <FlowCard label="Memory" tone="green" icon={MemoryStick} />
          <FlowCard label="Tools" tone="cyan" icon={Wrench} />
        </div>
        <FlowArrow />
        <div className="grid w-full max-w-[520px] gap-2 sm:grid-cols-3">
          <FlowCard label="Documents" />
          <FlowCard label="Decisions" />
          <FlowCard label="Tool results" />
        </div>
        <FlowArrow />
        <FlowCard label="Relevant context" tone="purple" icon={Layers3} />
        <FlowArrow />
        <FlowCard label="LLM / Agent" tone="purple" icon={Bot} />
        <FlowArrow />
        <FlowCard label="Agent action" tone="green" icon={Sparkles} />
      </div>
    </DiagramShell>
  );
}

function RepoTreeDiagram() {
  const items = [
    "frontend",
    "backend",
    "database",
    "authentication",
    "API routes",
    "tests",
    "environment",
    "deployment",
  ];
  return (
    <DiagramShell title="Repository context map">
      <div className="flex items-center gap-2 text-[13px] font-semibold text-text-primary">
        <FolderTree className="size-4 text-orange-600" strokeWidth={1.7} />
        Repository
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item}
            className="squircle rounded-[10px] border-2 border-orange-100 bg-white px-3 py-2 text-[12px] text-text-secondary"
          >
            <span className="text-orange-600">├──</span> {item}
          </div>
        ))}
      </div>
    </DiagramShell>
  );
}

function FeedbackLoopDiagram() {
  const steps = [
    "Agent changes code",
    "Run tests",
    "Inspect failures",
    "Update plan",
    "Modify implementation",
    "Validate again",
  ];
  return (
    <DiagramShell title="Execution feedback loop">
      <div className="flex flex-col items-center py-1">
        {steps.map((step, index) => (
          <div key={step} className="flex w-full flex-col items-center">
            <FlowCard
              label={step}
              tone={index === 0 ? "purple" : index === steps.length - 1 ? "green" : "neutral"}
              icon={index === 0 ? Terminal : index === steps.length - 1 ? Sparkles : GitBranch}
            />
            {index < steps.length - 1 ? <FlowArrow /> : null}
          </div>
        ))}
      </div>
    </DiagramShell>
  );
}

function CodingAgentPipeline() {
  const steps = [
    "Task",
    "Relevant files",
    "Architecture",
    "Dependencies",
    "Tests",
    "Recent changes",
    "Known decisions",
    "Requirements",
    "Instructions",
    "Implementation",
  ];
  return (
    <DiagramShell title="Coding agent context pipeline">
      <div className="flex flex-wrap justify-center gap-2">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-2">
            <span className="squircle rounded-[10px] border-2 border-orange-100 bg-white px-3 py-1.5 text-[11px] font-medium text-text-secondary">
              {step}
            </span>
            {index < steps.length - 1 ? (
              <span className="hidden text-orange-600/50 sm:inline" aria-hidden>
                →
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </DiagramShell>
  );
}

function ContextBuilderDiagram() {
  return (
    <DiagramShell title="Context builder architecture">
      <div className="flex flex-col items-center py-2">
        <FlowCard label="User task" tone="purple" icon={User} />
        <FlowArrow />
        <FlowCard label="Context builder" tone="cyan" icon={Brain} />
        <FlowArrow />
        <div className="grid w-full max-w-[520px] gap-2 sm:grid-cols-3">
          <FlowCard label="Instructions" tone="purple" icon={FileCode2} />
          <FlowCard label="Retrieval" tone="amber" icon={Database} />
          <FlowCard label="Memory" tone="green" icon={MemoryStick} />
        </div>
        <FlowArrow />
        <FlowCard label="Tool context" tone="cyan" icon={Wrench} />
        <FlowArrow />
        <FlowCard label="LLM / Agent" tone="purple" icon={Bot} />
        <FlowArrow />
        <FlowCard label="Action → Observation" tone="green" icon={Sparkles} />
      </div>
    </DiagramShell>
  );
}

function WorkspaceFlowDiagram() {
  const steps = [
    "Idea",
    "Architecture",
    "Documentation",
    "Code",
    "Decisions",
    "AI",
    "Implementation",
  ];
  return (
    <DiagramShell title="AI workspace flow">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-2">
            <span
              className={`squircle rounded-[10px] border-2 px-3 py-2 text-[12px] font-medium ${
                step === "AI"
                  ? "border-orange-600/35 bg-orange-50 text-text-primary"
                  : "border-orange-100 bg-white text-text-secondary"
              }`}
            >
              {step}
            </span>
            {index < steps.length - 1 ? (
              <span className="text-orange-600/40" aria-hidden>
                →
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </DiagramShell>
  );
}

function DecisionMemoryDiagram() {
  return (
    <DiagramShell title="Decision memory example">
      <div className="space-y-3">
        <div className="squircle rounded-[12px] border-2 border-[#C8EBD9] bg-[#F2FBF6] px-4 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-green">
            Previous decision
          </p>
          <p className="mt-1 text-[13px] text-text-primary">Use PostgreSQL rather than MongoDB.</p>
        </div>
        <div className="squircle rounded-[12px] border-2 border-orange-100 bg-white px-4 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-stone-600">
            Reason
          </p>
          <p className="mt-1 text-[13px] text-text-secondary">
            Existing analytics infrastructure already depends on PostgreSQL.
          </p>
        </div>
        <div className="squircle rounded-[12px] border-2 border-orange-600/25 bg-orange-50 px-4 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-orange-600">
            Impact
          </p>
          <p className="mt-1 text-[13px] text-text-secondary">
            New features should use the existing database layer.
          </p>
        </div>
      </div>
    </DiagramShell>
  );
}

function FactsConstraintsDiagram() {
  return (
    <DiagramShell title="Facts vs constraints vs task">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="squircle rounded-[12px] border-2 border-[#C5D9F5] bg-[#F3F7FD] p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-cyan">
            Facts
          </p>
          <ul className="mt-2 space-y-1.5 text-[12px] leading-[1.45] text-text-secondary">
            <li>API returns 20 projects</li>
            <li>
              Frontend expects <code className="text-text-primary">projects</code> array
            </li>
          </ul>
        </div>
        <div className="squircle rounded-[12px] border-2 border-[#EBD9C4] bg-[#FBF6F0] p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-orange">
            Constraints
          </p>
          <ul className="mt-2 space-y-1.5 text-[12px] leading-[1.45] text-text-secondary">
            <li>Do not break response shape</li>
            <li>Use existing DB abstraction</li>
          </ul>
        </div>
        <div className="squircle rounded-[12px] border-2 border-orange-600/25 bg-orange-50 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-orange-600">
            Task
          </p>
          <p className="mt-2 text-[12px] leading-[1.45] text-text-secondary">
            Add cursor-based pagination
          </p>
        </div>
      </div>
    </DiagramShell>
  );
}

function LocalAgentMachineDiagram() {
  return (
    <DiagramShell title="Local AI coding agent on your machine">
      <div className="flex flex-col items-center py-2">
        <FlowCard label="Your computer" tone="purple" icon={Monitor} />
        <FlowArrow />
        <div className="grid w-full max-w-[520px] gap-2 sm:grid-cols-2">
          <FlowCard label="Project files" tone="amber" icon={FolderTree} />
          <FlowCard label="Git repository" tone="cyan" icon={GitBranch} />
          <FlowCard label="Terminal" tone="neutral" icon={Terminal} />
          <FlowCard label="Coding agent CLI" tone="green" icon={Bot} />
        </div>
        <FlowArrow />
        <FlowCard label="AI model / provider (as configured)" tone="cyan" icon={Brain} />
      </div>
    </DiagramShell>
  );
}

function CompanionBridgeDiagram() {
  return (
    <DiagramShell title="Drawsy AI Companion bridge">
      <div className="flex flex-col items-center py-2">
        <FlowCard label="Drawsy AI canvas" tone="purple" icon={LayoutDashboard} />
        <FlowArrow />
        <FlowCard label="Drawsy AI Companion (local)" tone="cyan" icon={Monitor} />
        <FlowArrow />
        <div className="grid w-full max-w-[420px] gap-2 sm:grid-cols-2">
          <FlowCard label="Codex CLI" tone="amber" icon={Terminal} />
          <FlowCard label="OpenCode CLI" tone="amber" icon={Terminal} />
        </div>
        <FlowArrow />
        <FlowCard label="Local project" tone="green" icon={FolderTree} />
      </div>
      <p className="mt-3 text-center text-[11px] text-stone-600">
        These are two examples. Choose any supported local harness.
      </p>
    </DiagramShell>
  );
}

function ChatVsCanvasDiagram() {
  return (
    <DiagramShell title="Chat thread vs AI canvas">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="squircle rounded-[12px] border-2 border-orange-100 bg-white p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-stone-600">
            Linear chat
          </p>
          <div className="mt-3 flex flex-col items-center">
            {["Prompt", "Reply", "Prompt", "Reply"].map((step, i) => (
              <div key={`${step}-${i}`} className="flex w-full flex-col items-center">
                <FlowCard label={step} tone={i % 2 === 0 ? "neutral" : "cyan"} />
                {i < 3 ? <FlowArrow /> : null}
              </div>
            ))}
          </div>
        </div>
        <div className="squircle rounded-[12px] border-2 border-orange-600/25 bg-orange-50 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-orange-600">
            Visual canvas
          </p>
          <div className="mt-3 grid gap-2">
            <FlowCard label="Requirements" tone="purple" />
            <div className="grid grid-cols-2 gap-2">
              <FlowCard label="User flow" tone="amber" />
              <FlowCard label="Architecture" tone="cyan" />
            </div>
            <FlowCard label="Implementation" tone="green" />
            <FlowCard label="Local agent" tone="purple" icon={Bot} />
          </div>
        </div>
      </div>
    </DiagramShell>
  );
}

function FragmentedWorkflowDiagram() {
  const tools = [
    { label: "Slack", detail: "Feedback" },
    { label: "Notion", detail: "Requirements" },
    { label: "Figma", detail: "Design" },
    { label: "GitHub", detail: "Code" },
    { label: "Terminal", detail: "Agent" },
    { label: "Chat", detail: "Discussion" },
  ];
  return (
    <DiagramShell title="Fragmented AI coding workflow">
      <div className="grid gap-2 sm:grid-cols-3">
        {tools.map((tool) => (
          <div
            key={tool.label}
            className="squircle rounded-[12px] border-2 border-orange-100 bg-white px-3 py-2.5"
          >
            <p className="text-[13px] font-medium text-text-primary">{tool.label}</p>
            <p className="mt-0.5 text-[11px] text-stone-600">{tool.detail}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-center text-[12px] text-stone-600">
        You become the glue between every tool.
      </p>
    </DiagramShell>
  );
}

function VisualDevWorkflowDiagram() {
  const steps = [
    "Product goal",
    "Requirements",
    "User flows",
    "Architecture",
    "Implementation",
    "Local project",
    "AI agent",
  ];
  return (
    <DiagramShell title="Visual AI development workflow">
      <div className="flex flex-col items-center py-1">
        {steps.map((step, index) => (
          <div key={step} className="flex w-full flex-col items-center">
            <FlowCard
              label={step}
              tone={
                index === 0
                  ? "purple"
                  : index === steps.length - 1
                    ? "green"
                    : index >= 4
                      ? "cyan"
                      : "neutral"
              }
              icon={index === steps.length - 1 ? Bot : index === 5 ? FolderTree : undefined}
            />
            {index < steps.length - 1 ? <FlowArrow /> : null}
          </div>
        ))}
      </div>
    </DiagramShell>
  );
}

function DebuggingCanvasDiagram() {
  const steps = [
    "Bug",
    "Observed behavior",
    "Relevant files",
    "Possible cause",
    "Experiment",
    "Fix",
    "Test",
  ];
  return (
    <DiagramShell title="Debugging on a canvas">
      <div className="flex flex-col items-center py-1">
        {steps.map((step, index) => (
          <div key={step} className="flex w-full flex-col items-center">
            <FlowCard
              label={step}
              tone={index === 0 ? "amber" : index === steps.length - 1 ? "green" : "neutral"}
              icon={index === 0 ? Bug : index === steps.length - 1 ? Sparkles : undefined}
            />
            {index < steps.length - 1 ? <FlowArrow /> : null}
          </div>
        ))}
      </div>
    </DiagramShell>
  );
}

function AgenticControlSurfaceDiagram() {
  return (
    <DiagramShell title="Canvas as agent control surface">
      <div className="flex flex-col items-center py-2">
        <FlowCard label="Research" tone="amber" />
        <FlowArrow />
        <FlowCard label="Planning" tone="cyan" icon={Brain} />
        <FlowArrow />
        <FlowCard label="Implementation agent" tone="purple" icon={Bot} />
        <FlowArrow />
        <div className="grid w-full max-w-[420px] gap-2 sm:grid-cols-2">
          <FlowCard label="Tests" tone="neutral" />
          <FlowCard label="Review" tone="neutral" />
        </div>
        <FlowArrow />
        <FlowCard label="Result" tone="green" icon={Sparkles} />
      </div>
    </DiagramShell>
  );
}

function FragmentedChatCopyPasteDiagram() {
  const steps = [
    "Find information",
    "Copy",
    "Paste into AI",
    "Explain context",
    "Get answer",
    "Move answer elsewhere",
  ];
  return (
    <DiagramShell title="Fragmented AI chat workflow">
      <div className="flex flex-col items-center py-1">
        {steps.map((step, index) => (
          <div key={step} className="flex w-full flex-col items-center">
            <FlowCard
              label={step}
              tone={index === 0 ? "amber" : index === steps.length - 1 ? "neutral" : "neutral"}
            />
            {index < steps.length - 1 ? <FlowArrow /> : null}
          </div>
        ))}
      </div>
      <p className="mt-3 text-center text-[12px] text-stone-600">
        Intelligence is not the bottleneck — the workspace around AI is.
      </p>
    </DiagramShell>
  );
}

function PromptVsContextDiagram() {
  return (
    <DiagramShell title="Prompt vs context around a task">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="squircle rounded-[12px] border-2 border-orange-100 bg-white p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-stone-600">
            Prompt only
          </p>
          <div className="mt-3">
            <FlowCard label="Build authentication" tone="neutral" />
          </div>
        </div>
        <div className="squircle rounded-[12px] border-2 border-orange-600/25 bg-orange-50 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-orange-600">
            Context + task
          </p>
          <div className="mt-3 grid gap-2">
            <div className="grid grid-cols-2 gap-2">
              <FlowCard label="Requirements" tone="amber" />
              <FlowCard label="Architecture" tone="cyan" />
              <FlowCard label="Schema" tone="neutral" />
              <FlowCard label="Constraints" tone="neutral" />
            </div>
            <FlowCard label="Build authentication" tone="purple" icon={Bot} />
          </div>
        </div>
      </div>
    </DiagramShell>
  );
}

function AiWorkspaceLayersDiagram() {
  const layers = [
    { label: "Context", tone: "amber" as const },
    { label: "Visual thinking", tone: "cyan" as const },
    { label: "Connected tools", tone: "neutral" as const },
    { label: "AI & agents", tone: "purple" as const },
    { label: "Execution", tone: "green" as const },
    { label: "Local environment", tone: "cyan" as const },
  ];
  return (
    <DiagramShell title="Layers of an AI workspace">
      <div className="grid gap-2 sm:grid-cols-2">
        {layers.map((layer) => (
          <FlowCard key={layer.label} label={layer.label} tone={layer.tone} />
        ))}
      </div>
    </DiagramShell>
  );
}

function ScatteredToolsDiagram() {
  const tools = [
    "GitHub → Code",
    "Notion → Knowledge",
    "Slack → Conversations",
    "Drive → Documents",
    "Jira → Tasks",
    "Figma → Design",
    "Terminal → Execution",
    "AI → Intelligence",
  ];
  return (
    <DiagramShell title="Scattered tools around one company">
      <div className="grid gap-2 sm:grid-cols-2">
        {tools.map((tool) => (
          <div
            key={tool}
            className="squircle rounded-[10px] border-2 border-orange-100 bg-white px-3 py-2 text-[12px] text-text-secondary"
          >
            {tool}
          </div>
        ))}
      </div>
      <p className="mt-3 text-center text-[12px] text-stone-600">
        Each tool is useful. The gap between them is the hard part.
      </p>
    </DiagramShell>
  );
}

function ProgressNotChatDiagram() {
  return (
    <DiagramShell title="Progression vs prompt loop">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="squircle rounded-[12px] border-2 border-orange-100 bg-white p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-stone-600">
            Prompt loop
          </p>
          <div className="mt-3 flex flex-col items-center">
            {["Prompt", "Answer", "Prompt", "Answer"].map((step, i) => (
              <div key={`${step}-${i}`} className="flex w-full flex-col items-center">
                <FlowCard label={step} />
                {i < 3 ? <FlowArrow /> : null}
              </div>
            ))}
          </div>
        </div>
        <div className="squircle rounded-[12px] border-2 border-orange-600/25 bg-orange-50 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-orange-600">
            Workspace progression
          </p>
          <div className="mt-3 flex flex-col items-center">
            {["Scattered → Context", "Understood → Structure", "Plan → Action", "Real work"].map(
              (step, i, arr) => (
                <div key={step} className="flex w-full flex-col items-center">
                  <FlowCard
                    label={step}
                    tone={i === arr.length - 1 ? "green" : i === 0 ? "purple" : "cyan"}
                  />
                  {i < arr.length - 1 ? <FlowArrow /> : null}
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </DiagramShell>
  );
}

function InterfaceEvolutionDiagram() {
  const steps = [
    "Chatbots",
    "Assistants",
    "Copilots",
    "Agents",
    "Agentic workspaces",
  ];
  return (
    <DiagramShell title="From chat interface to work interface">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-2">
            <span
              className={`squircle rounded-[10px] border-2 px-3 py-2 text-[12px] font-medium ${
                index === steps.length - 1
                  ? "border-orange-600/35 bg-orange-50 text-text-primary"
                  : "border-orange-100 bg-white text-text-secondary"
              }`}
            >
              {step}
            </span>
            {index < steps.length - 1 ? (
              <span className="text-orange-600/40" aria-hidden>
                →
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </DiagramShell>
  );
}

function MissingLayerDiagram() {
  return (
    <DiagramShell title="The workspace as the missing layer">
      <div className="flex flex-col items-center py-2">
        <div className="grid w-full max-w-[520px] gap-2 sm:grid-cols-3">
          <FlowCard label="Research" tone="amber" />
          <FlowCard label="Design" tone="cyan" />
          <FlowCard label="Requirements" tone="neutral" />
        </div>
        <FlowArrow />
        <FlowCard label="Drawsy AI canvas" tone="purple" icon={LayoutDashboard} />
        <FlowArrow />
        <div className="grid w-full max-w-[420px] gap-2 sm:grid-cols-2">
          <FlowCard label="AI context" tone="cyan" icon={Brain} />
          <FlowCard label="Visual plan" tone="amber" />
        </div>
        <FlowArrow />
        <FlowCard label="AI agent" tone="purple" icon={Bot} />
        <FlowArrow />
        <FlowCard label="Real project" tone="green" icon={FolderTree} />
      </div>
    </DiagramShell>
  );
}

const diagrams: Record<string, () => ReactNode> = {
  "simple-agent": SimpleAgentFlow,
  "agent-context-stack": AgentContextStack,
  "repo-tree": RepoTreeDiagram,
  "feedback-loop": FeedbackLoopDiagram,
  "coding-agent-pipeline": CodingAgentPipeline,
  "context-builder": ContextBuilderDiagram,
  "workspace-flow": WorkspaceFlowDiagram,
  "decision-memory": DecisionMemoryDiagram,
  "facts-constraints": FactsConstraintsDiagram,
  "local-agent-machine": LocalAgentMachineDiagram,
  "companion-bridge": CompanionBridgeDiagram,
  "chat-vs-canvas": ChatVsCanvasDiagram,
  "fragmented-workflow": FragmentedWorkflowDiagram,
  "visual-dev-workflow": VisualDevWorkflowDiagram,
  "debugging-canvas": DebuggingCanvasDiagram,
  "agentic-control-surface": AgenticControlSurfaceDiagram,
  "fragmented-chat-copy": FragmentedChatCopyPasteDiagram,
  "prompt-vs-context": PromptVsContextDiagram,
  "ai-workspace-layers": AiWorkspaceLayersDiagram,
  "scattered-tools": ScatteredToolsDiagram,
  "progress-not-chat": ProgressNotChatDiagram,
  "interface-evolution": InterfaceEvolutionDiagram,
  "missing-layer": MissingLayerDiagram,
};

export function BlogDiagram({ name }: { name: string }) {
  const Diagram = diagrams[name];
  if (!Diagram) return null;
  return <Diagram />;
}
