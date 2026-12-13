"use client";

import { useEffect, useId, useRef } from "react";
import styles from "./HeroRibbon.module.css";

const messages = [
  "Big ideas deserve clear visuals",
  "From scattered thoughts to structured thinking",
  "Imagine it. Prompt it. Create it.",
];

// Vector 49 bounds, with the crest aligned to the Figma lettering guide.
const arc = "M -79 325.69 C 190 84 746 52 1044 52 C 1244 52 1423 76 1555.5 127";
const separator = "\u00a0 | \u00a0";
const sampleCount = 64;
const artWidth = 1440;
// Two26 advances about 72 units per second in the same 1440-wide SVG space.
const headlineSpeed = 72;

export function HeroRibbon() {
  const id = useId();
  const arcId = `${id}-arc`;
  const ribbonRef = useRef<SVGSVGElement>(null);
  const arcRef = useRef<SVGPathElement>(null);
  const bandRef = useRef<SVGPathElement>(null);
  const letteringRef = useRef<SVGTextElement>(null);
  const textRef = useRef<SVGTextPathElement>(null);
  const cycleRef = useRef<SVGTSpanElement>(null);

  useEffect(() => {
    const ribbon = ribbonRef.current;
    const path = arcRef.current;
    const band = bandRef.current;
    const lettering = letteringRef.current;
    const text = textRef.current;
    const cycle = cycleRef.current;
    if (!ribbon || !path || !band || !lettering || !text || !cycle) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const length = path.getTotalLength();
    const revealEdges = Array.from({ length: sampleCount + 1 }, (_, index) => {
      const point = path.getPointAtLength(length * (1 - index / sampleCount));
      return Math.min(100, Math.max(0, (point.x / artWidth) * 100));
    });

    let frame: number | null = null;
    let targetReveal = 0;
    let progress = 0;
    let previousFrame: number | null = null;
    let visible = false;
    let cycleLength = 0;
    let travel = 0;
    let lastReveal = -1;

    const paintReveal = (reveal: number) => {
      if (reveal === lastReveal) return;

      band.setAttribute("stroke-dashoffset", String(reveal - 1));
      // SVG text-on-path layout is expensive even behind a fully closed clip.
      if (reveal === 0 || lastReveal <= 0) {
        lettering.toggleAttribute("data-visible", reveal > 0);
        if (reveal > 0) cycleLength = cycle.getComputedTextLength();
      }
      const sample = reveal * sampleCount;
      const index = Math.min(sampleCount - 1, Math.floor(sample));
      const edge = revealEdges[index] +
        (revealEdges[index + 1] - revealEdges[index]) * (sample - index);
      lettering.style.clipPath = reveal === 1 ? "none" : `inset(0 0 0 ${edge}%) view-box`;
      lastReveal = reveal;
    };

    const canAnimate = () => visible && !document.hidden && !motion.matches;

    const paint = (now: number) => {
      frame = null;
      if (!canAnimate()) return;

      const elapsed = previousFrame === null ? 16 : Math.min(64, now - previousFrame);
      progress += (targetReveal - progress) * (1 - Math.exp(-elapsed / 90));
      if (Math.abs(targetReveal - progress) < 0.001) progress = targetReveal;
      // Ease the rounded tip into view and let it settle off the left edge.
      paintReveal(progress * progress * (3 - 2 * progress));

      if (progress > 0 && cycleLength > 0 && previousFrame !== null) {
        const seconds = elapsed / 1000;
        travel = (travel + seconds * headlineSpeed) % cycleLength;
        text.setAttribute("startOffset", String(-travel));
      }
      previousFrame = now;

      if (progress !== targetReveal || progress > 0) {
        frame = window.requestAnimationFrame(paint);
      } else {
        previousFrame = null;
      }
    };

    const syncAnimation = () => {
      if (!canAnimate()) {
        if (frame !== null) window.cancelAnimationFrame(frame);
        frame = null;
        previousFrame = null;
        if (motion.matches) text.setAttribute("startOffset", "0");
        return;
      }

      // Keep the scroll entrance on phones. On tall desktops reveal the part
      // already visible below the height-limited hero after a zoom change.
      const top = ribbon.getBoundingClientRect().top;
      const viewport = window.innerHeight;
      const entrance = window.innerWidth < 1100 ? Math.min(viewport, top + window.scrollY) : viewport;
      const distance = Math.max(1, Math.min(viewport * 0.42, entrance * 0.65, ribbon.clientHeight * 1.6));
      targetReveal = Math.min(1, Math.max(0, (entrance - top) / distance));
      if (frame === null) frame = window.requestAnimationFrame(paint);
    };

    const measureText = () => {
      if (progress > 0) cycleLength = cycle.getComputedTextLength();
    };

    const resize = () => {
      measureText();
      syncAnimation();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible && entry.boundingClientRect.top >= window.innerHeight) {
        progress = targetReveal = 0;
        paintReveal(0);
      }
      syncAnimation();
    });
    observer.observe(ribbon);
    window.addEventListener("scroll", syncAnimation, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", syncAnimation);
    motion.addEventListener("change", syncAnimation);
    document.fonts.addEventListener("loadingdone", measureText);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", syncAnimation);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", syncAnimation);
      motion.removeEventListener("change", syncAnimation);
      document.fonts.removeEventListener("loadingdone", measureText);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div id="hero-ribbon" className={styles.ribbon}>
      <ul className={styles.messages}>
        {messages.map((message) => <li key={message}>{message}</li>)}
      </ul>
      <svg
        ref={ribbonRef}
        className={styles.art}
        viewBox="0 0 1440 380"
        width="1440"
        height="380"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <path ref={arcRef} id={arcId} d={arc} />
        </defs>
        <path
          ref={bandRef}
          className={styles.band}
          d={arc}
          pathLength="1"
          strokeDasharray="1 1"
          strokeDashoffset="-1"
        />
        <text ref={letteringRef} className={styles.lettering} dy=".34em">
          <textPath ref={textRef} href={`#${arcId}`} startOffset="0">
            {[0, 1].map((copy) => (
              <tspan key={copy} ref={copy === 0 ? cycleRef : undefined}>
                {messages.map((message) => (
                  <tspan key={message}>
                    {message}<tspan className={styles.separator}>{separator}</tspan>
                  </tspan>
                ))}
              </tspan>
            ))}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
