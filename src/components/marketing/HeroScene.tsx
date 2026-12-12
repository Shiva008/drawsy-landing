"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

type HeroSceneProps = {
  children: ReactNode;
};

/** Staggers hero frame + copy intro on first paint. */
export function HeroScene({ children }: HeroSceneProps) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const scene = sceneRef.current;
    const hero = scene?.closest<HTMLElement>(".landing-hero");
    if (!hero) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const play = () => hero.classList.add("is-intro-played");

    if (reduce.matches) {
      play();
      return;
    }

    // Start the stagger under the splash so the title is visible as it opens.
    // On a return visit or a skipped splash, start immediately.
    const pending = document.querySelector(".site-intro[data-pending]");
    const timer = window.setTimeout(play, pending ? 800 : 0);
    window.addEventListener("site-intro-done", play, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("site-intro-done", play);
      hero.classList.remove("is-intro-played");
    };
  }, []);

  return (
    <div ref={sceneRef} className="landing-hero-scene">
      {children}
    </div>
  );
}
