"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { createIntroScrollGate } from "./introScrollGate";

let scroller: Lenis | null = null;

export function getSmoothScroller() {
  return scroller;
}

/** Shared smooth scrolling with a deliberate entrance to the reading section. */
export function SmoothScroll() {
  const pathname = usePathname();

  // Reset inertia and the homepage gate when the shared layout changes routes.
  useEffect(() => {
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const gate = createIntroScrollGate();
    let intro: HTMLElement | null = null;
    const lenis = new Lenis({
      autoRaf: true,
      autoResize: true,
      allowNestedScroll: true,
      smoothWheel: true,
      syncTouch: false,
      duration: coarsePointer ? 1.1 : 1.7,
      wheelMultiplier: 0.9 * 0.85,
      touchMultiplier: 1,
      gestureOrientation: "vertical",
      overscroll: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      anchors: false,
      virtualScroll: (data) => {
        if (!data.event.type.includes("wheel") || data.event.ctrlKey ||
            lenis.prefersReducedMotion || lenis.isStopped || lenis.isLocked) return true;
        const target = data.event.target;
        if (target instanceof Element && target.closest(
          '[data-lenis-prevent], textarea, select, input, [contenteditable="true"]',
        )) return true;
        if (pathname !== "/") return true;
        if (!intro?.isConnected) {
          intro = document.querySelector<HTMLElement>(".landing-audience-intro-section");
        }
        const time = performance.now();
        const scene = intro?.querySelector<HTMLElement>(".landing-audience-intro-scene");
        const pinTop = parseFloat(intro?.style.getPropertyValue("--intro-pin-top") ?? "");
        if (intro?.hasAttribute("data-intro-pinned") && scene && Number.isFinite(pinTop)) {
          data.deltaY = gate({
            delta: data.deltaY,
            current: lenis.animatedScroll,
            target: lenis.targetScroll,
            start: intro.getBoundingClientRect().top + window.scrollY - pinTop,
            distance: intro.offsetHeight - scene.offsetHeight,
            viewportWidth: window.innerWidth,
            time,
          });
        }
        if (data.deltaY === 0) {
          // Lenis ignores zero deltas before canceling the browser's wheel.
          if (data.event.cancelable) data.event.preventDefault();
          return false;
        }
        return true;
      },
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
  }, [pathname]);

  return null;
}
