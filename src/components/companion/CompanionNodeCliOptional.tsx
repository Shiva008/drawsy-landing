"use client";

import { useState } from "react";
import { companionDownload } from "@/lib/companion/content";
import type { InstallOs } from "@/lib/companion/downloads";
import { useCompanionOsSelection } from "@/lib/companion/CompanionOsProvider";
import { CompanionTerminalBlock } from "@/components/companion/CompanionTerminalBlock";

type PackageManager = "npm" | "pnpm" | "bun";

function getCliInstallCommand(os: InstallOs, manager: PackageManager) {
  const install =
    manager === "npm"
      ? "install --global --ignore-scripts @drawsy/companion@latest"
      : "add --global --ignore-scripts @drawsy/companion@latest";

  if (os === "windows") {
    const executable =
      manager === "npm" ? "npm.cmd" : manager === "pnpm" ? "pnpm.cmd" : "bun";
    return `${executable} ${install}; if ($LASTEXITCODE -eq 0) { drawsy-companion.cmd setup }`;
  }

  return `${manager} ${install} && drawsy-companion setup`;
}

/** Alternative to the desktop command in the Terminal panel. */
export function CompanionNodeCliOptional() {
  const { selectedOs, needsPlatformPick } = useCompanionOsSelection();
  const [packageManager, setPackageManager] =
    useState<PackageManager>("npm");
  const [copyStatus, setCopyStatus] = useState<string | null>(null);

  const cliCommand = selectedOs
    ? getCliInstallCommand(selectedOs, packageManager)
    : null;

  async function copy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${key}-ok`);
      window.setTimeout(() => setCopyStatus(null), 1800);
    } catch {
      setCopyStatus(`${key}-fail`);
      window.setTimeout(() => setCopyStatus(null), 2200);
    }
  }

  return (
    <div className="landing-companion-cli-optional">
      <h4 className="landing-companion-cli-optional-summary">
        {companionDownload.cliOptionalSummary}
      </h4>
      <div className="landing-companion-cli-optional-body">
        {needsPlatformPick ? (
          <p className="landing-companion-setup-hint">
            {companionDownload.choosePlatformHint}
          </p>
        ) : (
          <>
            <div
              className="landing-companion-os-pills landing-companion-os-pills--compact"
              role="group"
              aria-label="Package manager"
            >
              {(["npm", "pnpm", "bun"] as const).map((manager) => (
                <button
                  key={manager}
                  type="button"
                  onClick={() => setPackageManager(manager)}
                  aria-pressed={packageManager === manager}
                  className={`landing-companion-os-pill${
                    packageManager === manager ? " is-active" : ""
                  }`}
                >
                  {manager}
                </button>
              ))}
            </div>
            {cliCommand && selectedOs ? (
              <CompanionTerminalBlock
                shellLabel={
                  selectedOs === "windows"
                    ? `PowerShell · ${packageManager}`
                    : `Terminal · ${packageManager}`
                }
                command={cliCommand}
                copyKey={selectedOs + packageManager}
                copyStatus={copyStatus}
                onCopy={(key, value) => void copy(key, value)}
              />
            ) : null}
          </>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {copyStatus?.endsWith("-ok")
          ? "Command copied to clipboard"
          : copyStatus?.endsWith("-fail")
            ? "Could not copy command"
            : ""}
      </p>
    </div>
  );
}
