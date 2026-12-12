export const repository = "DrawsyAI/drawsy-ai-companion";
const releases = "https://github.com/" + repository + "/releases";

type GitHubRelease = {
  tag_name: string;
  prerelease: boolean;
  draft: boolean;
  assets: { name: string; state: string; size: number }[];
};

export type PlatformBuild = {
  version: string;
  page: string;
  installer: string;
  alternate: string | null;
};

// Match exact filenames, so a CLI package or an ARM Linux artifact can never
// be presented as the x64 desktop installer. Keep both links on one release.
export function selectCompanionBuilds(data: GitHubRelease[]) {
  const stable = data.filter(r => !r.draft && !r.prerelease && /^v\d+\.\d+\.\d+$/.test(r.tag_name))
    .sort((a, b) => b.tag_name.localeCompare(a.tag_name, "en", { numeric: true }));
  const platforms: Record<"macos" | "linux" | "windows", PlatformBuild | null> = {
    windows: null, macos: null, linux: null,
  };
  for (const { tag_name: tag, assets } of stable) {
    const names = new Set(assets.filter(a => a.state === "uploaded" && a.size > 0).map(a => a.name));
    if (!names.has("SHA256SUMS")) continue;
    const version = tag.slice(1);
    const prefix = "Drawsy.Companion-" + version;
    const base = releases + "/download/" + tag + "/";
    function build(installer: string, alternate: string): PlatformBuild | null {
      return names.has(installer) ? {
        version, page: releases + "/tag/" + tag, installer: base + installer,
        alternate: names.has(alternate) ? base + alternate : null,
      } : null;
    }
    platforms.macos ??= build(prefix + "-arm64.dmg", prefix + "-arm64-mac.zip");
    platforms.linux ??= build(prefix + ".AppImage", "drawsy-companion_" + version + "_amd64.deb");
    platforms.windows ??= build(prefix + "-win-x64-setup.exe", prefix + "-win-x64.zip")
      ?? build(prefix + "-win-x64-unsigned-setup.exe", prefix + "-win-x64-unsigned.zip");
    if (platforms.windows && platforms.macos && platforms.linux) break;
  }
  const tag = stable[0]?.tag_name;
  if (!tag || !Object.values(platforms).some(Boolean)) return null;
  return {
    tag, version: tag.slice(1), platforms, releasesPageUrl: releases + "/tag/" + tag,
    // Keep the existing API fields for earlier clients.
    windowsExeUrl: platforms.windows?.installer ?? null,
    windowsZipUrl: platforms.windows?.alternate ?? null,
    macDmgUrl: platforms.macos?.installer ?? null,
    macZipUrl: platforms.macos?.alternate ?? null,
    linuxAppImageUrl: platforms.linux?.installer ?? null,
    linuxDebUrl: platforms.linux?.alternate ?? null,
  };
}

export type CompanionReleaseAssets = NonNullable<ReturnType<typeof selectCompanionBuilds>>;

export async function fetchCompanionReleaseAssets(): Promise<CompanionReleaseAssets | null> {
  try {
    const response = await fetch(
      `https://api.github.com/repos/${repository}/releases?per_page=100`,
      {
        headers: { Accept: "application/vnd.github+json", "User-Agent": "Drawsy-Landing-Companion" },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(10000),
      },
    );
    return response.ok ? selectCompanionBuilds(await response.json()) : null;
  } catch {
    return null;
  }
}
