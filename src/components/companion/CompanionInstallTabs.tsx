"use client";

import Image from "next/image";
import { Download, Sparkles, SquareTerminal } from "lucide-react";
import { useState } from "react";
import {
  allInstallOs,
  companionDesktopSurface,
  companionOsLabels,
  companionRelease,
  desktopCommand,
  getCompanionPlatform,
  type InstallOs,
} from "@/lib/companion/downloads";
import { companionDownload } from "@/lib/companion/content";
import { buildCompanionAgentInstallPrompt } from "@/lib/companion/agentInstallPrompt";
import { useCompanionOsSelection } from "@/lib/companion/CompanionOsProvider";
import { useCompanionRelease } from "@/lib/companion/useCompanionRelease";
import { useCompanionArchitecture } from "@/lib/companion/useCompanionArchitecture";
import { CompanionTerminalBlock } from "@/components/companion/CompanionTerminalBlock";
import type { PlatformBuild } from "@/lib/companion/githubRelease";
import { CompanionNodeCliOptional } from "./CompanionNodeCliOptional";

/** Desktop-43 "3 ways to Install" section: tabs + card, buttons follow the visitor's OS. */

const tabs = [
  { id: "direct", label: "Download", icon: Download, method: "Direct Download Method" },
  { id: "terminal", label: "Terminal", icon: SquareTerminal, method: "Terminal Method" },
  { id: "agent", label: "AI agent", icon: Sparkles, method: "AI Agent Method" },
] as const;
type TabId = (typeof tabs)[number]["id"];

function DirectDownload({ os, build }: { os: InstallOs; build?: PlatformBuild | null }) {
  const surface = companionDesktopSurface[os];
  const windows = os === "windows";
  const format = os === "macos" ? "Apple Silicon (DMG)" : windows ? "EXE" : "AppImage";
  const alternate = os === "linux" ? "Debian / Ubuntu (.deb)" : os === "macos" ? "Apple Silicon ZIP" : "Windows ZIP";
  return (
    <>
      <h3 className="ci-title">{surface.description}</h3>
      <div className="ci-actions">
        <a href={windows ? companionRelease.storeUrl : build?.page} target="_blank"
          rel="noopener noreferrer" className="ci-btn ci-btn--primary">
          {surface.primaryCta}
        </a>
        {build && <a href={build.installer} target="_blank" rel="noopener noreferrer" className="ci-btn ci-btn--outline">
          Download v{build.version} · {format}
        </a>}
        {build?.alternate && <a href={build.alternate} target="_blank" rel="noopener noreferrer" className="ci-link">
          {alternate}
        </a>}
      </div>
    </>
  );
}

export function CompanionInstallTabs() {
  const { selectedOs, detected, isAutoDetected, selectOs } = useCompanionOsSelection();
  const [tab, setTab] = useState<TabId>("direct");
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const active = tabs.find((t) => t.id === tab)!;
  const osName = selectedOs ? companionOsLabels[selectedOs] : null;
  const release = useCompanionRelease();
  const architecture = useCompanionArchitecture();
  const arch = detected === selectedOs ? architecture : "unknown";
  const build = selectedOs && release?.platforms[selectedOs];
  const command = selectedOs && desktopCommand(selectedOs, build?.version);
  const unsupported = arch === "32bit" || (selectedOs === "macos" ? arch === "x86" : arch === "arm");

  async function copy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${key}-ok`);
    } catch {
      setCopyStatus(`${key}-fail`);
    }
    window.setTimeout(() => setCopyStatus(null), 2000);
  }

  return (
    <section className="ci-section" id="download" aria-labelledby="companion-download-title">
      <svg
        className="ci-curve"
        viewBox="0 0 1440 700"
        preserveAspectRatio="none"
        aria-hidden
        focusable="false"
      >
        <path pathLength="1" d="M0 32C300 10 560 150 668 420C780 690 1100 700 1440 548" />
      </svg>

      <svg className="ci-curve ci-curve-compact" viewBox="0 0 360 64" aria-hidden focusable="false">
        <path pathLength="1" d="M-12 9C100 9 96 55 190 55S296 9 372 9" />
      </svg>

      <div className="ci-inner">
        <div className="ci-head" data-reveal>
          <h2 id="companion-download-title" className="ci-heading">
            3 ways to install{osName ? " on " : ""}
            {osName ? <span className="ci-heading-os" key={osName}>{osName}</span> : null}
          </h2>
          <p className="ci-sub">
            Choose the desktop app, run one terminal command, or give your AI agent a prompt.
          </p>
          <div
            className="ci-os"
            role="group"
            aria-label={isAutoDetected ? `Choose your computer, detected ${osName}` : "Choose your computer"}
            style={{ "--tab-index": selectedOs ? allInstallOs.indexOf(selectedOs) : 0 } as React.CSSProperties}
          >
            {allInstallOs.map((os) => (
              <button
                key={os}
                type="button"
                aria-pressed={selectedOs === os}
                className={`ci-os-btn${selectedOs === os ? " is-active" : ""}`}
                onClick={() => selectOs(os)}
              >
                <Image src={getCompanionPlatform(os)!.logo} width={18} height={18} alt="" />
                {companionOsLabels[os]}
              </button>
            ))}
          </div>
        </div>

        <div
          className="ci-tabs"
          role="tablist"
          aria-label="Install method"
          data-reveal
          style={{ "--tab-index": tabs.indexOf(active) } as React.CSSProperties}
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`install-tab-${t.id}`}
              aria-controls="install-options"
              tabIndex={tab === t.id ? 0 : -1}
              onKeyDown={(event) => {
                const index = tabs.indexOf(t);
                const next = {
                  ArrowLeft: (index + tabs.length - 1) % tabs.length,
                  ArrowRight: (index + 1) % tabs.length,
                  Home: 0,
                  End: tabs.length - 1,
                }[event.key];
                if (next === undefined) return;
                event.preventDefault();
                setTab(tabs[next].id);
                document.getElementById(`install-tab-${tabs[next].id}`)?.focus();
              }}
              aria-selected={tab === t.id}
              className={`ci-tab${tab === t.id ? " is-active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              <span className="ci-marble" aria-hidden="true"><t.icon size={19} /></span>
              <span className="ci-tab-label">{t.label}</span>
            </button>
          ))}
        </div>

        <div className="ci-card" data-reveal="soft">
          <div className="ci-copy" id="install-options" role="tabpanel" aria-labelledby={`install-tab-${tab}`}>
            <div className="ci-content" key={`${tab}-${selectedOs}`}>
              <p className="ci-method">{active.method}</p>

              {!selectedOs ? (
                <>
                  <h3 className="ci-title">Pick Windows, macOS or Linux above to see your install options.</h3>
                  <noscript>
                    {allInstallOs.map((os) => (
                      <p key={os} className="ci-note">
                        <a className="ci-link" href={companionDesktopSurface[os].primaryHref}>
                          {companionOsLabels[os]} — {companionDesktopSurface[os].primaryCta}
                        </a>
                      </p>
                    ))}
                  </noscript>
                </>
              ) : unsupported ? (
                <>
                  <h3 className="ci-title">{selectedOs === "macos" ? "The Mac app requires Apple Silicon." :
                    "The " + osName + " desktop app requires an x64 computer."}</h3>
                  <p className="ci-note">This processor isn’t supported by the desktop installer. Choose another computer above.</p>
                </>
              ) : !command ? (
                <div role="status">
                  <h3 className="ci-title">{release === undefined ? "Checking downloads…" :
                    "We couldn’t verify a " + osName + " installer."}</h3>
                  {release !== undefined && <a className="ci-link" href={companionRelease.releasesUrl}
                    target="_blank" rel="noopener noreferrer">Check releases on GitHub</a>}
                </div>
              ) : tab === "direct" ? (
                <DirectDownload os={selectedOs} build={build} />
              ) : tab === "terminal" ? (
                <>
                  <h3 className="ci-title">One command in your terminal, and Companion installs itself.</h3>
                  <CompanionTerminalBlock
                    shellLabel={selectedOs === "windows" ? "PowerShell / Command Prompt" : selectedOs === "macos" ? "Terminal · Apple Silicon" : "Terminal · Linux x64"}
                    command={command}
                    copyKey={selectedOs}
                    copyStatus={copyStatus}
                    onCopy={(k, v) => void copy(k, v)}
                  />
                </>
              ) : (
                <>
                  <h3 className="ci-title">Paste one prompt and your AI agent installs it for you.</h3>
                  <CompanionTerminalBlock
                    shellLabel={companionDownload.agentPromptBarLabel}
                    command={buildCompanionAgentInstallPrompt(selectedOs, command)}
                    copyKey={"agent-" + selectedOs}
                    copyStatus={copyStatus}
                    onCopy={(k, v) => void copy(k, v)}
                    copyLabels={{
                      idle: companionDownload.agentPromptCopy,
                      ok: companionDownload.agentPromptCopied,
                      fail: companionDownload.agentPromptCopyFailed,
                    }}
                    codeLayout="scroll"
                  />
                </>
              )}
            </div>
            {tab === "terminal" && <CompanionNodeCliOptional />}
            <div className="ci-dots" aria-hidden>
              {tabs.map((t) => (
                <span key={t.id} className={tab === t.id ? "is-active" : undefined} />
              ))}
            </div>
          </div>

          <div className="ci-panel">
            <Image
              src="/preview_drawsy.png"
              alt="Drawsy AI canvas with drawing and diagram tools"
              width={2828}
              height={1684}
              sizes="(max-width: 960px) 86vw, min(70vw, 960px)"
              className="ci-shot"
              data-reveal
            />
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {copyStatus?.endsWith("-ok") ? "Copied to clipboard" : copyStatus?.endsWith("-fail") ? "Could not copy" : ""}
        </p>
      </div>
    </section>
  );
}
