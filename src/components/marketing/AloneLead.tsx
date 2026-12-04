"use client";

import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type MutableRefObject } from "react";

const TechText = lazy(() => import("@/components/marketing/TechText"));

const LEAD = "Meet everyone on one canvas, in real time.";

type AloneLeadProps = {
  progressRef: MutableRefObject<number>;
  wakeRef: MutableRefObject<(() => void) | null>;
};

/** Same TechText type-on as audience lead, driven by parent scroll. */
type TitleMetrics = {
  fontSize: number;
  fontWeight: number;
  fontFamily: string;
  lineHeight: number;
};

export function AloneLead({ progressRef, wakeRef }: AloneLeadProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [nearby, setNearby] = useState(false);
  const [metrics, setMetrics] = useState<TitleMetrics | null>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNearby(true);
      observer.disconnect();
    }, { rootMargin: "500px 0px" });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!nearby) return;
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const readTitleMetrics = () => {
      const title = rootRef.current
        ?.closest(".landing-alone-frame")
        ?.querySelector<HTMLElement>(".landing-alone-title");
      if (!title) return;

      const style = getComputedStyle(title);
      const fontSize = parseFloat(style.fontSize);
      const lineHeight = parseFloat(style.lineHeight);
      const fontWeight = parseInt(style.fontWeight, 10) || 600;
      const fontFamily = style.fontFamily;

      if (!(fontSize > 0)) return;

      setMetrics({
        fontSize,
        fontWeight,
        fontFamily,
        lineHeight: Number.isFinite(lineHeight) && lineHeight > 0 ? lineHeight : fontSize * 1.42,
      });
    };

    const sync = () => {
      setReduced(reduceQuery.matches);
      readTitleMetrics();
    };

    sync();
    window.addEventListener("resize", sync);
    reduceQuery.addEventListener("change", sync);
    const ro = new ResizeObserver(sync);
    const frame = rootRef.current?.closest(".landing-alone-frame");
    if (frame) ro.observe(frame);
    const title = frame?.querySelector(".landing-alone-title");
    if (title) ro.observe(title);
    void document.fonts?.ready.then(readTitleMetrics);

    return () => {
      window.removeEventListener("resize", sync);
      reduceQuery.removeEventListener("change", sync);
      ro.disconnect();
    };
  }, [nearby]);

  const fallback = <span aria-hidden="true">{LEAD}</span>;
  return (
    <div ref={rootRef} className="landing-alone-lead">
      <span className="sr-only">{LEAD}</span>
      {metrics && !reduced ? (
        <Suspense fallback={fallback}>
          <TechText
            text={LEAD}
            fontFamily={metrics.fontFamily}
            fontWeight={metrics.fontWeight}
            fontSize={metrics.fontSize}
            lineHeightRatio={metrics.lineHeight / metrics.fontSize}
            letterSpacing={0}
            align="center"
            color="var(--theme-dark)"
            accentColor="var(--theme-accent)"
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={0}
            intro="type"
            introDuration={1.4}
            introProgressRef={progressRef}
            introWakeRef={wakeRef}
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
        </Suspense>
      ) : fallback}
    </div>
  );
}
