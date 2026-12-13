"use client";

import { useEffect, useRef } from "react";
import { SAKURA_MARKUP } from "./markup";
import { initSakuraRig } from "./rig";

/** Cherry blossom branch with hanging AI tool badges (grab, flick, tap the branch). */
export function SakuraScene({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    // Fresh markup each mount so the intro animation and ropes start clean.
    el.innerHTML = SAKURA_MARKUP;
    const dispose = initSakuraRig();
    return () => {
      dispose();
      el.innerHTML = "";
    };
  }, []);

  return (
    <div
      ref={host}
      className={className}
      role="img"
      aria-label="Cherry blossom branch with Cursor, Pi, Claude Code, Grok Build, Oh My Pi, Sparx, OpenCode and Codex"
    />
  );
}
