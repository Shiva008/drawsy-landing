"use client";

import { useLayoutEffect, useMemo, useRef, type CSSProperties } from "react";

type Point = { x: number; y: number };

/** FAST wordmark arc toward #love (1440 artboard space); start blends from measured inline F. */
const FAST_ARC = {
  p0: { x: 778, y: 172 },
  p1: { x: 1060, y: 128 },
  p2: { x: 1210, y: 400 },
  p3: { x: 380, y: 518 },
} as const;

function cubicPoint(t: number, p0: Point, p1: Point, p2: Point, p3: Point): Point {
  const u = 1 - t;
  const u2 = u * u;
  const u3 = u2 * u;
  const t2 = t * t;
  const t3 = t2 * t;
  return {
    x: u3 * p0.x + 3 * u2 * t * p1.x + 3 * u * t2 * p2.x + t3 * p3.x,
    y: u3 * p0.y + 3 * u2 * t * p1.y + 3 * u * t2 * p2.y + t3 * p3.y,
  };
}

function cubicTangent(t: number, p0: Point, p1: Point, p2: Point, p3: Point): Point {
  const u = 1 - t;
  return {
    x:
      3 * u * u * (p1.x - p0.x) +
      6 * u * t * (p2.x - p1.x) +
      3 * t * t * (p3.x - p2.x),
    y:
      3 * u * u * (p1.y - p0.y) +
      6 * u * t * (p2.y - p1.y) +
      3 * t * t * (p3.y - p2.y),
  };
}

function fastArcPlacement(index: number, count: number) {
  const t = count <= 1 ? 0 : index / (count - 1);
  const { p0, p1, p2, p3 } = FAST_ARC;
  const point = cubicPoint(t, p0, p1, p2, p3);
  const tan = cubicTangent(t, p0, p1, p2, p3);
  const rotate = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
  return { ...point, rotate, t };
}

/** F small, each next letter taller. Pull stays 0 so glyphs touch but do not stack. */
const FAST_LETTERS = [
  { ch: "F", size: 50, pull: 0, color: "#ff4eb8" },
  { ch: "a", size: 56, pull: 0, color: "#ff5cc0" },
  { ch: "a", size: 64, pull: 0, color: "#f85cc8" },
  { ch: "a", size: 74, pull: 0, color: "#ee58d4" },
  { ch: "a", size: 86, pull: 0, color: "#e054dc" },
  { ch: "s", size: 100, pull: 0, color: "#d050e4" },
  { ch: "t", size: 116, pull: 0, color: "#c04cec" },
  { ch: "t", size: 134, pull: 0, color: "#b048f0" },
  { ch: "t", size: 154, pull: 0, color: "#a046f4" },
  { ch: "t", size: 176, pull: 0, color: "#9044f6" },
  { ch: "t", size: 200, pull: 0, color: "#8246f4" },
  { ch: "t", size: 226, pull: 0, color: "#7648f2" },
  { ch: "t", size: 254, pull: 0, color: "#6e4af0" },
  { ch: "t", size: 284, pull: 0, color: "#684cec" },
  { ch: "t", size: 316, pull: 0, color: "#6450e8" },
  { ch: "t", size: 350, pull: 0, color: "#6150ff" },
] as const;

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function segment(progress: number, start: number, end: number) {
  if (end <= start) return progress >= end ? 1 : 0;
  return clamp01((progress - start) / (end - start));
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function offsetInArtboard(el: HTMLElement, artboard: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== artboard) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

/** Inline “really FAST…” then scroll bends the word along a C toward #love */
export function FastSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const arcPlacements = useMemo(
    () => FAST_LETTERS.map((_, i) => fastArcPlacement(i, FAST_LETTERS.length)),
    [],
  );
  const arcPlacementsRef = useRef(arcPlacements);
  arcPlacementsRef.current = arcPlacements;
  const arcOffsetRef = useRef<Point>({ x: 0, y: 0 });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrowQuery = window.matchMedia("(max-width: 1100px)");
    const pin = section.querySelector<HTMLElement>(".landing-fast-pin");
    const sticky = section.querySelector<HTMLElement>(".landing-fast-sticky");
    const artboard = section.querySelector<HTMLElement>(".landing-fast-artboard");
    const viewport = section.querySelector<HTMLElement>(".landing-fast-viewport");
    const letters = () =>
      section.querySelectorAll<HTMLElement>(".landing-fast-ch");

    let frame = 0;
    let inlineLayout: Point[] = [];
    let layoutDirty = true;

    const clipRightForLetters = () => {
      if (!viewport) return window.innerWidth;
      const box = viewport.getBoundingClientRect();
      return Math.min(box.right, window.innerWidth) - 1;
    };

    const letterFitsWidth = (letter: HTMLElement, clipRight: number) => {
      const rect = letter.getBoundingClientRect();
      if (rect.width < 1) return true;
      return rect.left < clipRight && rect.right <= clipRight + 0.5;
    };

    const measureInline = () => {
      if (!artboard) return;
      const nodes = letters();
      // offsetLeft/Top ignore transforms. Clearing them mid-bend dropped the
      // letters back to the baseline for a frame and they jumped.
      inlineLayout = Array.from(nodes).map((letter) =>
        offsetInArtboard(letter, artboard),
      );
      layoutDirty = false;

      if (inlineLayout.length >= 1) {
        const first = inlineLayout[0];
        const arc0 = arcPlacementsRef.current[0];
        if (arc0) {
          arcOffsetRef.current = {
            x: first.x - arc0.x,
            y: first.y - arc0.y,
          };
        }
      }
    };

    const clearInline = () => {
      section.classList.remove("is-scrub", "is-bend");
      letters().forEach((letter) => {
        letter.classList.remove("is-offscreen");
        letter.style.removeProperty("opacity");
        letter.style.removeProperty("transform");
      });
      layoutDirty = true;
    };

    const paint = () => {
      frame = 0;
      const nodes = letters();

      if (reduceQuery.matches || narrowQuery.matches || !pin || !sticky || !artboard) {
        clearInline();
        return;
      }

      section.classList.add("is-scrub");

      const range = Math.max(1, pin.offsetHeight - sticky.offsetHeight);
      const progress = clamp01(-pin.getBoundingClientRect().top / range);

      /** Inline reveal first (~first half of pin), then bend toward #love */
      const REVEAL_SPAN = 0.52;
      const BEND_START = 0.52;
      const BEND_END = 0.94;

      const focus =
        clamp01(progress / REVEAL_SPAN) * Math.max(1, nodes.length - 1);
      const bend = easeOutCubic(segment(progress, BEND_START, BEND_END));

      section.classList.toggle("is-bend", bend > 0.03);

      if (layoutDirty || inlineLayout.length !== nodes.length) {
        measureInline();
      }

      const clipRight = clipRightForLetters();
      const arc = arcPlacementsRef.current;
      const { x: arcOx, y: arcOy } = arcOffsetRef.current;

      nodes.forEach((letter, index) => {
        const inline = inlineLayout[index] ?? { x: 0, y: 0 };
        const raw = arc[index] ?? { x: inline.x, y: inline.y, rotate: 0 };
        const target = {
          x: raw.x + arcOx,
          y: raw.y + arcOy,
          rotate: raw.rotate,
        };
        const local = clamp01(focus - index + 1);
        const eased = 1 - (1 - local) ** 3;
        const rise = bend < 0.04 ? (1 - eased) * 16 : 0;

        if (eased < 0.04) {
          letter.classList.add("is-offscreen");
          letter.style.opacity = "0";
          letter.style.transform = "translate3d(0, 0, 0)";
          return;
        }

        if (bend < 0.04) {
          const hidden = !letterFitsWidth(letter, clipRight);
          letter.classList.toggle("is-offscreen", hidden);
          if (hidden) {
            letter.style.opacity = "0";
            letter.style.transform = "translate3d(0, 0, 0)";
            return;
          }
        } else {
          letter.classList.remove("is-offscreen");
        }

        const letterBend = bend * eased;
        const dx = (target.x - inline.x) * letterBend;
        const dy = (target.y - inline.y) * letterBend;
        const rot = target.rotate * letterBend;

        letter.style.opacity = eased.toFixed(3);
        letter.style.transform = `translate3d(${dx.toFixed(2)}px, ${(dy + rise).toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      });
    };

    const requestPaint = () => {
      if (frame) return;
      frame = requestAnimationFrame(paint);
    };

    const requestRemeasure = () => {
      layoutDirty = true;
      requestPaint();
    };

    measureInline();
    paint();
    window.addEventListener("scroll", requestPaint, { passive: true });
    window.addEventListener("resize", requestRemeasure);
    reduceQuery.addEventListener("change", requestPaint);
    narrowQuery.addEventListener("change", requestPaint);

    return () => {
      window.removeEventListener("scroll", requestPaint);
      window.removeEventListener("resize", requestRemeasure);
      reduceQuery.removeEventListener("change", requestPaint);
      narrowQuery.removeEventListener("change", requestPaint);
      if (frame) cancelAnimationFrame(frame);
      clearInline();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="landing-fast"
      id="fast"
      aria-labelledby="landing-fast-title"
    >
      <div className="landing-fast-pin">
        <div className="landing-fast-sticky">
          <div className="landing-fast-viewport">
            <div className="landing-fast-artboard">
              <div className="landing-fast-copy">
                <h2 id="landing-fast-title" className="landing-fast-heading">
                  Create Diagrams like really
                  <span className="sr-only"> fast</span>
                  <span className="landing-fast-word" aria-hidden="true">
                    {FAST_LETTERS.map((letter, i) => (
                      <span
                        key={`${letter.ch}-${i}`}
                        className="landing-fast-ch"
                        style={
                          {
                            "--s": letter.size,
                            "--pull": letter.pull,
                            "--c": letter.color,
                          } as CSSProperties
                        }
                      >
                        {letter.ch}
                      </span>
                    ))}
                  </span>
                </h2>
              </div>
              <p className="landing-fast-lead">
                Whether it&apos;s something simple or complex, just describe
                your idea to Drawsy and watch it come to life!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}