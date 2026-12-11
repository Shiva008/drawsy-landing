"use client";

import { type CSSProperties, useLayoutEffect, useRef } from "react";
import { introSpeed } from "@/components/motion/introScrollGate";

const LEAD =
  "It's designed for everyone, but primarily for people who want to build or visualize something while maintaining complete control over the final output.";

const WORDS = Array.from(LEAD.matchAll(/\S+/g));

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

/** The orange highlight follows reading order while the intro is pinned. */
export function AudienceLead() {
  const ref = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    const section = root?.closest<HTMLElement>(".landing-audience-intro-section");
    const scene = section?.querySelector<HTMLElement>(".landing-audience-intro-scene");
    if (!root || !section || !scene) return;

    const nav = document.querySelector<HTMLElement>(".landing-nav");
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let pinTop = 0;
    let pinDistance = 0;
    let lastPosition: number | undefined;

    const paint = () => {
      frame = 0;
      if (pinDistance <= 0) return;

      const scrolled = pinTop - section.getBoundingClientRect().top;
      const progress = clamp01((scrolled / pinDistance - 0.02) / 0.88);
      const position = Math.round((progress * (LEAD.length + 12) - 1) * 100) / 100;
      if (position === lastPosition) return;
      lastPosition = position;
      root.style.setProperty("--lead-position", String(position));
    };

    const requestPaint = () => {
      if (frame) return;
      frame = requestAnimationFrame(paint);
    };

    const measure = () => {
      section.style.setProperty("--intro-speed", String(introSpeed(window.innerWidth)));
      const viewport = window.innerHeight;
      const navBottom = Math.max(0, nav?.getBoundingClientRect().bottom ?? 0);
      const sceneHeight = scene.offsetHeight;
      const canPin = !reduceQuery.matches && viewport - navBottom >= sceneHeight + 24;
      pinTop = Math.max(0, Math.round((viewport + navBottom - sceneHeight) / 2));
      section.toggleAttribute("data-intro-pinned", canPin);
      section.style.setProperty("--intro-pin-top", `${pinTop}px`);
      pinDistance = canPin ? section.offsetHeight - sceneHeight : 0;
      requestPaint();
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scene);
    if (nav) observer.observe(nav);
    window.addEventListener("scroll", requestPaint, { passive: true });
    window.addEventListener("resize", measure);
    reduceQuery.addEventListener("change", measure);

    return () => {
      window.removeEventListener("scroll", requestPaint);
      window.removeEventListener("resize", measure);
      reduceQuery.removeEventListener("change", measure);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
      section.removeAttribute("data-intro-pinned");
      section.style.removeProperty("--intro-pin-top");
      section.style.removeProperty("--intro-speed");
      root.style.removeProperty("--lead-position");
    };
  }, []);

  return (
    <p ref={ref} className="landing-audience-lead">
      <span className="sr-only">{LEAD}</span>
      <span aria-hidden="true">
        {WORDS.map(({ 0: word, index: wordStart }, index) => (
          <span key={index}>
            {index > 0 && " "}
            <span className="landing-audience-lead-word">
              {Array.from(word, (character, offset) => (
                <span
                  key={offset}
                  className="landing-audience-lead-letter"
                  style={{ "--lead-index": wordStart + offset } as CSSProperties}
                >
                  {character}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </p>
  );
}
