"use client";

import Image from "next/image";
import { useState } from "react";
import {
  allInstallOs,
  companionDesktopSurface,
  companionOsLabels,
  companionRelease,
  desktopInstallCommands,
  type InstallOs,
} from "@/lib/companion/downloads";
import { companionDownload } from "@/lib/companion/content";
import { buildCompanionAgentInstallPrompt } from "@/lib/companion/agentInstallPrompt";
import { useCompanionOsSelection } from "@/lib/companion/CompanionOsProvider";
import { useCompanionRelease } from "@/lib/companion/useCompanionRelease";
import { useCompanionArchitecture } from "@/lib/companion/useCompanionArchitecture";
import { CompanionTerminalBlock } from "@/components/companion/CompanionTerminalBlock";

/** Desktop-43 "3 ways to Install" section: tabs + card, buttons follow the visitor's OS. */

const tabs = [
  { id: "direct", label: "Direct Download", method: "Direct Download Method" },
  { id: "terminal", label: "Terminal Method", method: "Terminal Method" },
  { id: "agent", label: "AI Agent", method: "AI Agent Method" },
] as const;
type TabId = (typeof tabs)[number]["id"];

function DirectDownload({ os, autoDetected }: { os: InstallOs; autoDetected: boolean }) {
  const release = useCompanionRelease();
  const detectedArch = useCompanionArchitecture();
  // This computer's chip only means something when the visitor is on that OS.
  const arch = autoDetected ? detectedArch : null;
  const surface = companionDesktopSurface[os];
  const version = release ? `v${release.version}` : "latest";
  const chip = arch === "x86" ? "Intel" : "Apple Silicon";

  let secondary: { href: string; label: string } | null = null;
  let alt: { href: string; label: string } | null = null;
  if (os === "macos") {
    secondary = {
      href: release?.macDmgUrl ?? companionRelease.releasesUrl,
      label: `Download ${version} · ${chip} (DMG)`,
    };
    alt = {
      href: release?.macZipUrl ?? companionRelease.releasesUrl,
      label: `Zip for ${chip}`,
    };
  } else if (os === "windows") {
    secondary = {
      href: release?.windowsExeUrl ?? companionRelease.releasesUrl,
      label: `Download ${version} (EXE)`,
    };
    alt = { href: companionRelease.releasesUrl, label: "All Windows files on GitHub" };
  } else {
    secondary = {
      href: release?.linuxAppImageUrl ?? companionRelease.releasesUrl,
      label: `Download ${version} (AppImage)`,
    };
    alt = {
      href: release?.linuxDebUrl ?? companionRelease.releasesUrl,
      label: "Debian / Ubuntu (.deb)",
    };
  }

  return (
    <>
      <h3 className="ci-title">{surface.description}</h3>
      <div className="ci-actions">
        <a
          href={surface.primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          className="ci-btn ci-btn--primary"
        >
          {surface.primaryCta}
        </a>
        <a
          href={secondary.href}
          target="_blank"
          rel="noopener noreferrer"
          className="ci-btn ci-btn--outline"
        >
          {secondary.label}
        </a>
        <a href={alt.href} target="_blank" rel="noopener noreferrer" className="ci-link">
          {alt.label}
        </a>
      </div>
      {os === "macos" && arch === "x86" ? (
        <p className="ci-note">
          Current GitHub builds are Apple Silicon. On Intel, use the Terminal Method.
        </p>
      ) : null}
      {os === "windows" ? <p className="ci-note">{companionDownload.windowsDirectHint}</p> : null}
    </>
  );
}

export function CompanionInstallTabs() {
  const { selectedOs, isAutoDetected, selectOs } = useCompanionOsSelection();
  const [tab, setTab] = useState<TabId>("direct");
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const active = tabs.find((t) => t.id === tab)!;
  const osName = selectedOs ? companionOsLabels[selectedOs] : null;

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
            3 ways to Install{osName ? " on " : ""}
            {osName ? <span className="ci-heading-os" key={osName}>{osName}</span> : null}
          </h2>
          <p className="ci-sub">
            Choose the desktop app, run one terminal command, or give your AI agent a prompt.
          </p>
          <div className="ci-os" role="group" aria-label="Choose your computer">
            <span>{selectedOs ? (isAutoDetected ? "Detected your computer. Not on it?" : "Showing:") : "Pick your computer:"}</span>
            {allInstallOs.map((os) => (
              <button
                key={os}
                type="button"
                aria-pressed={selectedOs === os}
                className={`ci-os-btn${selectedOs === os ? " is-active" : ""}`}
                onClick={() => selectOs(os)}
              >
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
              {t.label}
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
              ) : tab === "direct" ? (
                <DirectDownload os={selectedOs} autoDetected={isAutoDetected} />
              ) : tab === "terminal" ? (
                <>
                  <h3 className="ci-title">One command in your terminal, and Companion installs itself.</h3>
                  <CompanionTerminalBlock
                    shellLabel={selectedOs === "windows" ? "PowerShell / Command Prompt" : "Terminal"}
                    command={desktopInstallCommands[selectedOs]}
                    copyKey="native"
                    copyStatus={copyStatus}
                    onCopy={(k, v) => void copy(k, v)}
                  />
                  <p className="ci-note">Skip this if you already installed with Direct Download.</p>
                </>
              ) : (
                <>
                  <h3 className="ci-title">Paste one prompt and your AI agent installs it for you.</h3>
                  <CompanionTerminalBlock
                    shellLabel={companionDownload.agentPromptBarLabel}
                    command={buildCompanionAgentInstallPrompt()}
                    copyKey="agent"
                    copyStatus={copyStatus}
                    onCopy={(k, v) => void copy(k, v)}
                    copyLabels={{
                      idle: companionDownload.agentPromptCopy,
                      ok: companionDownload.agentPromptCopied,
                      fail: companionDownload.agentPromptCopyFailed,
                    }}
                    codeLayout="scroll"
                  />
                  <p className="ci-note">{companionDownload.agentPromptCompat}</p>
                </>
              )}
            </div>
            <div className="ci-dots" aria-hidden>
              {tabs.map((t) => (
                <span key={t.id} className={tab === t.id ? "is-active" : undefined} />
              ))}
            </div>
          </div>

          <div className="ci-panel">
            <Image
              src="/preview_drawsy.png"
              alt="Drawsy canvas with drawing and diagram tools"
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
