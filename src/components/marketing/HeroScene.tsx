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

    const id = requestAnimationFrame(() => {
      requestAnimationFrame(play);
    });

    return () => {
      cancelAnimationFrame(id);
      hero.classList.remove("is-intro-played");
    };
  }, []);

  return (
    <div ref={sceneRef} className="landing-hero-scene">
      {children}
    </div>
  );
}