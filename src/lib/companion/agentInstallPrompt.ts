import { siteConfig } from "@/config/site";
import { companionRelease, companionOsLabels, type InstallOs } from "./downloads";

/** Keep the platform and installer identical to the selected terminal tab. */
export function buildCompanionAgentInstallPrompt(os: InstallOs, command: string) {
  const platform = os === "macos" ? "Apple Silicon macOS" : companionOsLabels[os] + " x64";
  return `Install Drawsy AI Companion on this computer so Drawsy AI can connect to the local coding tools I already use. Complete the setup and verify the result.

- Confirm that this is my own ${platform} desktop. If the OS or processor does not match, or this is a remote machine, container, or CI environment, stop and explain. Never bypass security warnings or confirmations.
- Check whether Companion is already running at http://127.0.0.1:3031/health. The desktop app and CLI share one connection. Do not run both, replace an existing installation, or stop an unknown process. If already running, report its status and skip installation.
- For the desktop app, use my local ${os === "windows" ? "PowerShell or Command Prompt" : "terminal"} and run:
${command}
${os === "windows"
  ? "If winget fails, open " + companionRelease.storeUrl + " and let me complete the Store prompts. Do not use unsigned downloads unless I explicitly request them."
  : "The installer checks the selected release against SHA256SUMS. Stop if verification fails."}
- Do not install, update, sign in to, or change any coding tool. Preserve existing logins and do not read secrets.
- Only if I explicitly request a windowless service, use the CLI instead. Require existing Node.js 22+ and npm, pnpm or Bun. Check CLI status first. Only update a confirmed CLI service with my permission, after disabling its sign-in startup and stopping it. Install @drawsy/companion@latest globally with --ignore-scripts, then run drawsy-companion setup (on Windows use npm.cmd, pnpm.cmd or bun and drawsy-companion.cmd).
- For desktop, verify the app opened and /health on 127.0.0.1:3031 reports ok=true. For CLI, verify drawsy-companion status reports running and startup enabled. Report each local tool's availability exactly as Companion reports it. Detection alone does not prove runtime compatibility.

Report installation status, verified version, local connection and available tools. If a check was unavailable, say so. On success, direct me to ${siteConfig.appUrl} to sign in, open a canvas and start AI chat. Otherwise explain the blocker and next step.`;
}
