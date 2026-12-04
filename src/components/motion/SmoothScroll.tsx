"use client";

import Lenis from "lenis";
import { useEffect } from "react";

let scroller: Lenis | null = null;

export function getSmoothScroller() {
  return scroller;
}

/** Match the wheel response on the Two26 Studio homepage. */
export function SmoothScroll() {
  useEffect(() => {
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const lenis = new Lenis({
      autoRaf: true,
      autoResize: true,
      smoothWheel: true,
      syncTouch: false,
      duration: coarsePointer ? 1.1 : 1.7,
      wheelMultiplier: 0.9,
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
