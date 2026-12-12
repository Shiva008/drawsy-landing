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

    let id = 0;
    const queuePlay = () => {
      id = requestAnimationFrame(() => {
        id = requestAnimationFrame(play);
      });
    };
    window.addEventListener("site-intro-done", queuePlay);
    if (!document.querySelector(".site-intro[data-pending]") &&
        !document.documentElement.classList.contains("is-site-intro")) queuePlay();

    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("site-intro-done", queuePlay);
      hero.classList.remove("is-intro-played");
    };
  }, []);

  return (
    <div ref={sceneRef} className="landing-hero-scene">
      {children}
    </div>
  );
}
