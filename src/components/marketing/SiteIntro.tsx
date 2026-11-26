"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
  type TransitionEvent,
} from "react";
import { getSmoothScroller } from "@/components/motion/SmoothScroll";
import CursorGrid from "@/components/marketing/CursorGrid";

/** 5×7 block glyphs. 1 = a filled grid box. */
const BLOCKS: Record<string, string[]> = {
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  W: ["10001", "10001", "10001", "10101", "10101", "01010", "01010"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
};

const WORD = "DRAWSYAI";
/** One module for the word and the grid behind it. */
const CELL = 16;
const TOTAL_BLOCKS = WORD.split("").reduce((count, letter) => {
  return (
    count +
    BLOCKS[letter].join("").split("").filter((cell) => cell === "1").length
  );
}, 0);

/** Opacity fade is 0.85s after a 0.35s delay. Finish even if transitionend never fires. */
const ZOOM_FALLBACK_MS = 1500;

function releaseSite() {
  const root = document.documentElement;
  root.classList.remove("is-site-intro", "is-site-intro-exit");
  getSmoothScroller()?.start();
  window.dispatchEvent(new Event("site-intro-done"));
}

function BlockWord({
  shown,
  wordRef,
}: {
  shown: number;
  wordRef: RefObject<HTMLDivElement | null>;
}) {
  let order = 0;

  return (
    <div ref={wordRef} className="site-intro-word" aria-hidden="true">
      {WORD.split("").map((letter, index) => {
        const start = order;
        const rows = BLOCKS[letter].map((row, rowIndex) => (
          <span className="site-intro-row" key={rowIndex}>
            {row.split("").map((cell, cellIndex) => {
              if (cell !== "1") {
                return <span key={cellIndex} className="site-intro-box" />;
              }
              const mine = order;
              order += 1;
              return (
                <span
                  key={cellIndex}
                  className={`site-intro-box${mine < shown ? " is-on" : ""}`}
                />
              );
            })}
          </span>
        ));
        const typing = shown >= start && shown < order;

        return (
          <span className="site-intro-glyph" key={`${letter}-${index}`}>
            <span className="site-intro-glyph-body">{rows}</span>
            {typing ? <span className="site-intro-caret is-on" /> : null}
          </span>
        );
      })}
    </div>
  );
}

/** Opening grid: DrawsyAI in boxes, then a center click zooms into the site. */
export function SiteIntro() {
  const [phase, setPhase] = useState<"grid" | "zoom" | "done">("grid");
  const [shown, setShown] = useState(0);
  const wordRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      releaseSite();
      setPhase("done");
      return;
    }

    document.documentElement.classList.add("is-site-intro");
  }, []);

  useEffect(() => {
    if (phase !== "grid") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(TOTAL_BLOCKS);
      return;
    }

    const id = window.setInterval(() => {
      setShown((count) => (count >= TOTAL_BLOCKS ? count : count + 1));
    }, 38);

    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === "done") {
      releaseSite();
      return;
    }

    const stop = window.setInterval(() => {
      getSmoothScroller()?.stop();
    }, 80);

    return () => window.clearInterval(stop);
  }, [phase]);

  useEffect(() => {
    if (phase !== "zoom") return;
    const fallback = window.setTimeout(() => setPhase("done"), ZOOM_FALLBACK_MS);
    return () => window.clearTimeout(fallback);
  }, [phase]);

  useEffect(() => {
    return () => {
      // Strict Mode runs this cleanup and remounts immediately. Wait a tick so a
      // real navigation can release Lenis, without tearing the intro down in dev.
      window.setTimeout(() => {
        if (!document.querySelector(".site-intro")) releaseSite();
      }, 0);
    };
  }, []);

  if (phase === "done") return null;

  const finishZoom = (event: TransitionEvent<HTMLDivElement>) => {
    if (phase !== "zoom") return;
    if (event.target !== event.currentTarget) return;
    if (event.type !== "transitioncancel" && event.propertyName !== "opacity") return;
    setPhase("done");
  };

  const enter = () => {
    if (phase !== "grid") return;
    document.documentElement.classList.remove("is-site-intro");
    document.documentElement.classList.add("is-site-intro-exit");
    window.dispatchEvent(new Event("site-intro-exit"));
    setPhase("zoom");
  };

  return (
    <div
      className={`site-intro${phase === "zoom" ? " is-zoom" : ""}`}
      onTransitionEnd={finishZoom}
      onTransitionCancel={finishZoom}
    >
      <div className="site-intro-stage">
        <CursorGrid
          className="site-intro-grid"
          cellSize={CELL}
          color="#161616"
          lightMode
          highlight="area"
          gridStyle="lines"
          radius={140}
          holdTime={400}
          fadeDuration={800}
          fillOpacity={0.06}
          gridOpacity={0.08}
          spotlight={0.6}
          clickPulse
          edgeFade={0.18}
        >
          <BlockWord shown={shown} wordRef={wordRef} />
        </CursorGrid>
      </div>

      <button
        type="button"
        className={`site-intro-hit${shown >= TOTAL_BLOCKS ? " is-ready" : ""}`}
        onClick={enter}
      >
        <span className="sr-only">DrawsyAI</span>
        <span className="site-intro-hint">Click to enter</span>
      </button>
    </div>
  );
}
