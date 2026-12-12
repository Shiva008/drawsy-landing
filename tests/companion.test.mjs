import assert from "node:assert/strict";
import test from "node:test";
import { selectCompanionBuilds } from "../src/lib/companion/githubRelease.ts";
import { desktopCommand } from "../src/lib/companion/downloads.ts";

function release(v, names, options = {}) {
  return {
    tag_name: "v" + v, draft: false, prerelease: false,
    assets: ["SHA256SUMS", ...names.map(n => "Drawsy.Companion-" + v + n)]
      .map(name => ({ name, state: "uploaded", size: 500 })),
    ...options,
  };
}

const previous = release("0.1.40", ["-arm64.dmg", "-arm64-mac.zip", ".AppImage"]);
const latest = release("0.1.42", ["-win-x64-unsigned-setup.exe", "-win-x64-unsigned.zip", ".AppImage"]);

test("independent stable desktop versions, even when a CLI or preview is newer", () => {
  const { platforms } = selectCompanionBuilds([
    previous, latest, release("1.0.0", ["-arm64.dmg"], { draft: true }),
    release("0.2.0", ["-arm64.dmg"], { prerelease: true }),
    release("2.0.0", ["-arm64.dmg"], { tag_name: "cli-v2.0.0" }),
  ]);
  assert.equal(platforms.macos.version, "0.1.40");
  assert.match(platforms.macos.alternate, /v0\.1\.40\/Drawsy\.Companion-0\.1\.40-arm64-mac\.zip$/);
  assert.equal(platforms.windows.version, "0.1.42");
  assert.equal(platforms.linux.version, "0.1.42");
  assert.equal(platforms.linux.alternate, null);
  assert.ok(desktopCommand("macos", platforms.macos.version).endsWith("macos 0.1.40"));
  assert.ok(desktopCommand("linux", platforms.linux.version).endsWith("linux 0.1.42"));
});

test("new Mac installer supersedes fallback without borrowing a ZIP", () => {
  const { platforms } = selectCompanionBuilds([previous, latest, release("0.1.100", ["-arm64.dmg"])]);
  assert.equal(platforms.macos.version, "0.1.100");
  assert.equal(platforms.macos.alternate, null);
});

test("no misleading commands or links for missing, incomplete or mismatched builds", () => {
  const broken = release("0.1.43", ["-arm64.dmg"]);
  broken.assets[0].state = "starter";
  assert.equal(selectCompanionBuilds([broken, release("0.1.44", ["-arm64.AppImage"])]), null);
  assert.equal(selectCompanionBuilds([latest]).platforms.macos, null);
  assert.equal(desktopCommand("macos"), null);
  assert.equal(desktopCommand("linux", "1.2.3; echo test"), null);
  assert.equal(desktopCommand("windows"), "winget install --id 9PD4MGJ9BW4F --source msstore");
});
