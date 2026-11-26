"use client";

import { useLayoutEffect, useRef, useState } from "react";
import TechText from "@/components/marketing/TechText";

const LEAD =
  "It's designed for everyone, but primarily for people who want to build or visualize something while maintaining complete control over the final output.";

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

/** Letters type on as the paragraph rises through the viewport. */
export function AudienceLead() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [fontSize, setFontSize] = useState(48);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrowQuery = window.matchMedia("(max-width: 767px)");

    let frame = 0;

    const paint = () => {
      frame = 0;
      const narrow = narrowQuery.matches;
      const reduce = reduceQuery.matches;
      setReduced(reduce);
      setFontSize(narrow ? 22 : 48);
      if (reduce) {
        setProgress(1);
        return;
      }
      const viewHeight = window.innerHeight || 1;
      const top = root.getBoundingClientRect().top;
      const start = viewHeight * 0.92;
      const end = viewHeight * 0.28;
      setProgress(clamp01((start - top) / (start - end || 1)));
    };

    const requestPaint = () => {
      if (frame) return;
      frame = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", requestPaint, { passive: true });
    window.addEventListener("resize", requestPaint);
    reduceQuery.addEventListener("change", requestPaint);
    narrowQuery.addEventListener("change", requestPaint);

    return () => {
      window.removeEventListener("scroll", requestPaint);
      window.removeEventListener("resize", requestPaint);
      reduceQuery.removeEventListener("change", requestPaint);
      narrowQuery.removeEventListener("change", requestPaint);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="landing-audience-lead">
      <span className="sr-only">{LEAD}</span>
      <TechText
        text={LEAD}
        fontWeight={600}
        fontSize={fontSize}
        letterSpacing={0}
        align="left"
        color="#161616"
        accentColor="#8030f1"
        reveal="letter"
        dashLength={4}
        dashGap={2}
        specks={0}
        intro={reduced ? "none" : "type"}
        introDuration={1.4}
        introProgress={reduced ? undefined : progress}
        clickKick={false}
        guides={false}
        selection={false}
        labels={false}
        draggable={false}
        sweep={false}
        lineStyle="dashed"
        strokeWidth={1.5}
        speed={1}
        bounce={0.4}
        reach={160}
        softness={0.7}
      />
    </div>
  );
}
