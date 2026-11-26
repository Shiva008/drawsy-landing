"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { AloneLead } from "@/components/marketing/AloneLead";

const BAND_TOP = 12600;
const FRAME_W = 1440;
/** Projector unit: bar + shell (Figma y at 12700). */
const CANVAS_BAND_TOP = 12600 + 100;
/** Bar 28 + shell padding (16+20) + Frame 226 height 595. */
const CANVAS_H = 28 + 16 + 595 + 20;

const CURSORS = [
  {
    id: "adarsh",
    name: "Adarsh",
    left: 1162,
    top: 12811,
    align: "start" as const,
    flip: false,
    from: "#f17634",
    to: "#f5a275",
  },
  {
    id: "ansh",
    name: "Ansh",
    left: 1085,
    top: 13293,
    align: "start" as const,
    flip: false,
    from: "#3670e2",
    to: "#6390e8",
  },
  {
    id: "malika",
    name: "Malika",
    left: 147,
    top: 13323,
    align: "end" as const,
    flip: true,
    from: "#00a835",
    to: "#00db45",
  },
  {
    id: "shivam",
    name: "Shivam",
    left: 167,
    top: 12922,
    align: "end" as const,
    flip: true,
    from: "#ce36e2",
    to: "#e287ee",
  },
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

function canvasPos(left: number, top: number): CSSProperties {
  return {
    left: `calc(${left} / ${FRAME_W} * 100cqi)`,
    top: `calc(${(top - CANVAS_BAND_TOP) / CANVAS_H} * 100%)`,
  };
}

function CursorArrow({ flip }: { flip?: boolean }) {
  return (
    <svg
      className={`landing-alone-pointer${flip ? " is-flip" : ""}`}
      width="32"
      height="48"
      viewBox="0 0 32 48"
      fill="none"
      aria-hidden
    >
      <path
        d="M3.5 3.5V38.5L11.5 30.5L17.5 44.5L21.5 42.5L15.5 28.5L27.5 26.5L3.5 3.5Z"
        fill="#FFFFFF"
        stroke="#161616"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Title + bar first; scroll unrolls projector screen, then teammates on canvas. */
export function AloneSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leadProgressRef = useRef(0);
  const leadWakeRef = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrowQuery = window.matchMedia("(max-width: 900px)");
    const pin = section.querySelector<HTMLElement>(".landing-alone-pin");
    const sticky = section.querySelector<HTMLElement>(".landing-alone-sticky");
    const shell = section.querySelector<HTMLElement>(".landing-alone-shell");
    const shot = section.querySelector<HTMLElement>(".landing-alone-shot");
    const track = section.querySelector<HTMLElement>(".landing-alone-bar-track");
    const lead = section.querySelector<HTMLElement>(".landing-alone-lead");
    const cursorNodes = () =>
      section.querySelectorAll<HTMLElement>(".landing-alone-cursor");

    let tick = 0;

    const setLead = (progress: number) => {
      leadProgressRef.current = progress;
      if (lead) lead.style.opacity = progress > 0.02 ? "1" : "0";
      leadWakeRef.current?.();
    };

    const clearInline = () => {
      section.classList.remove(
        "is-scrub",
        "is-bar-only",
        "is-open",
        "is-drawing-line",
      );
      shell?.style.removeProperty("--alone-unroll");
      track?.style.removeProperty("--alone-track");
      track?.style.removeProperty("--alone-line-bright");

      shot?.style.removeProperty("opacity");
      if (lead) lead.style.removeProperty("opacity");
      setLead(1);

      cursorNodes().forEach((node) => {
        node.style.removeProperty("opacity");
        node.style.removeProperty("transform");
      });
    };

    const paint = () => {
      tick = 0;

      if (
        reduceQuery.matches ||
        narrowQuery.matches ||
        !pin ||
        !sticky ||
        !shell ||
        !shot ||
        !track
      ) {
        clearInline();
        shell?.style.setProperty("--alone-unroll", "1");
        track?.style.setProperty("--alone-track", "1");
        setLead(1);
        return;
      }

      section.classList.add("is-scrub");
      const range = Math.max(1, pin.offsetHeight - sticky.offsetHeight);
      const progress = clamp01(-pin.getBoundingClientRect().top / range);

      const line = easeOutCubic(segment(progress, 0, 0.2));
      const unroll = easeOutCubic(segment(progress, 0.22, 0.78));
      const shotIn = easeOutCubic(segment(progress, 0.38, 0.82));
      const leadIn = easeOutCubic(segment(progress, 0.76, 0.94));

      const gatedUnroll = line < 0.92 ? 0 : unroll;
      shell.style.setProperty("--alone-unroll", gatedUnroll.toFixed(4));
      track.style.setProperty("--alone-track", (0.12 + line * 0.88).toFixed(4));
      track.style.setProperty("--alone-line-bright", line.toFixed(4));

      section.classList.toggle("is-bar-only", gatedUnroll < 0.04);
      section.classList.toggle("is-open", gatedUnroll > 0.94);
      section.classList.toggle("is-drawing-line", line < 0.98 && gatedUnroll < 0.02);

      shot.style.opacity = (shotIn * gatedUnroll).toFixed(3);

      setLead(leadIn);

      cursorNodes().forEach((node, index) => {
        const local = easeOutCubic(
          segment(progress, 0.8 + index * 0.035, 0.98),
        );
        const align = node.classList.contains("is-align-end");
        const fromX = align ? -40 : 40;

        node.style.opacity = local.toFixed(3);
        node.style.transform = `translate3d(${(fromX * (1 - local)).toFixed(2)}px, ${(18 * (1 - local)).toFixed(2)}px, 0)`;
      });
    };

    const queue = () => {
      if (tick) return;
      tick = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    reduceQuery.addEventListener("change", queue);
    narrowQuery.addEventListener("change", queue);

    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      reduceQuery.removeEventListener("change", queue);
      narrowQuery.removeEventListener("change", queue);
      if (tick) cancelAnimationFrame(tick);
      clearInline();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="landing-alone"
      aria-labelledby="landing-alone-title"
    >
      <div className="landing-alone-pin">
        <div className="landing-alone-sticky">
          <div className="landing-alone-inner">
            <div className="landing-alone-frame">
              <h2 id="landing-alone-title" className="landing-alone-title">
                No fun doing this alone!
              </h2>

              <div className="landing-alone-canvas">
                <div className="landing-alone-stage">
                  <div className="landing-alone-bar" aria-hidden>
                    <span className="landing-alone-bar-track" />
                  </div>
                  <div className="landing-alone-shell">
                    <div className="landing-alone-shot">
                      <Image
                        src="/colaboration.png"
                        alt="Drawsy collaboration canvas with AI sidebar"
                        width={2828}
                        height={1684}
                        className="landing-alone-shot-img"
                        sizes="(max-width: 900px) 100vw, 902px"
                        priority={false}
                      />
                    </div>
                  </div>
                </div>

                <ul
                  className="landing-alone-cursors"
                  aria-label="Collaborators"
                >
                  {CURSORS.map((cursor) => (
                    <li
                      key={cursor.id}
                      className={`landing-alone-cursor is-align-${cursor.align}`}
                      style={canvasPos(cursor.left, cursor.top)}
                    >
                    <CursorArrow flip={cursor.flip} />
                    <span
                      className="landing-alone-cursor-label"
                      style={{
                        background: `linear-gradient(180deg, ${cursor.from} 0%, ${cursor.to} 100%)`,
                      }}
                    >
                      {cursor.name}
                    </span>
                  </li>
                  ))}
                </ul>
              </div>

              <AloneLead progressRef={leadProgressRef} wakeRef={leadWakeRef} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}