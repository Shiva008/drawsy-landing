import type { CompanionOsId } from "@/lib/companion/detectOs";

export type { CompanionOsId, CompanionCpuArch } from "@/lib/companion/detectOs";

export const companionRelease = {
  releasesUrl: "https://github.com/DrawsyAI/drawsy-ai-companion/releases",
  storeUrl: "https://apps.microsoft.com/detail/9PD4MGJ9BW4F",
} as const;

export const companionPlatformGroups = [
  { id: "macos", name: "macOS", logo: "/assets/companion/apple.svg" },
  { id: "windows", name: "Windows", logo: "/assets/companion/windows.svg" },
  { id: "linux", name: "Linux", logo: "/assets/companion/linux-tux.png" },
] as const;

export type InstallOs = Exclude<CompanionOsId, "unknown">;

export function desktopCommand(os: InstallOs, version?: string) {
  if (os === "windows") return "winget install --id 9PD4MGJ9BW4F --source msstore";
  if (!version || !/^\d+\.\d+\.\d+$/.test(version)) return null;
  // The versioned installer is available on both the test and production site.
  const origin = typeof window !== "undefined" && window.location.hostname === "app.drawsyai.com"
    ? "https://app.drawsyai.com" : "https://drawsy-landing-three.vercel.app";
  return `curl -fsSL ${origin}/companion-install.sh | sh -s -- ${os} ${version}`;
}

export function getCompanionPlatform(os: CompanionOsId) {
  if (os === "unknown") return null;
  return companionPlatformGroups.find((group) => group.id === os) ?? null;
}

/** Primary install destination for the detected OS. */
export function getCompanionPrimaryHref(os: CompanionOsId): string {
  if (os === "windows") return companionRelease.storeUrl;
  return "/companion#download";
}

export function getCompanionInstallLabel(
  os: CompanionOsId,
  unknownLabel = "Choose how to install",
): string {
  const platform = getCompanionPlatform(os);
  return platform ? `Install on ${platform.name}` : unknownLabel;
}

export const companionDesktopSurface: Record<
  InstallOs,
  { description: string; primaryCta: string; primaryHref: string }
> = {
  windows: {
    description:
      "Microsoft Store (recommended) or direct download — no terminal required.",
    primaryCta: "Install from Microsoft Store",
    primaryHref: companionRelease.storeUrl,
  },
  macos: {
    description:
      "Download Companion for Apple Silicon Macs.",
    primaryCta: "View macOS downloads",
    primaryHref: companionRelease.releasesUrl,
  },
  linux: {
    description:
      "Download Companion for x64 Linux.",
    primaryCta: "View Linux downloads",
    primaryHref: companionRelease.releasesUrl,
  },
};

export const companionOsLabels: Record<InstallOs, string> = {
  windows: "Windows",
  macos: "macOS",
  linux: "Linux",
};

export const allInstallOs: InstallOs[] = ["windows", "macos", "linux"];
