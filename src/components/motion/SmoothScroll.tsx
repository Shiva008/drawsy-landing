"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/** Matches main Drawsy marketing site nav clearance (see scroll-padding-top). */
export const NAV_OFFSET = -72;

let scroller: Lenis | null = null;

export function getSmoothScroller() {
  return scroller;
}

/** Lenis smooth scroll — same tuning as D:\\DrawsyAI\\drawsyai. */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      autoResize: true,
      smoothWheel: true,
      syncTouch: false,
      lerp: 0.048,
      wheelMultiplier: 0.42,
      touchMultiplier: 1,
      gestureOrientation: "vertical",
      overscroll: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      anchors: false,
      prevent: (node) =>
        node.closest(
          '[data-lenis-prevent], textarea, select, input, [contenteditable="true"]',
        ) !== null,
    });

    scroller = lenis;

    return () => {
      if (scroller === lenis) scroller = null;
      lenis.destroy();
    };
  }, []);

  return null;
}