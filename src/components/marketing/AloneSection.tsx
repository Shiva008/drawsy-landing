"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { AloneLead } from "@/components/marketing/AloneLead";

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
    left: 167,
    top: 12922,
    align: "end" as const,
    flip: true,
    from: "#00a835",
    to: "#00db45",
  },
  {
    id: "shivam",
    name: "Shivam",
    left: 147,
    top: 13323,
    align: "end" as const,
    flip: true,
    from: "#ce36e2",
    to: "#e287ee",
  },
  {
    id: "mishra",
    name: "Mishra",
    left: 1268,
    top: 13270,
    align: "end" as const,
    flip: true,
    from: "#e0a100",
    to: "#f5c842",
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
    "--cursor-left": `calc(${left} / ${FRAME_W} * 100cqi)`,
    "--cursor-top": `calc(${(top - CANVAS_BAND_TOP) / CANVAS_H} * 100%)`,
  } as CSSProperties;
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
    const pin = section.querySelector<HTMLElement>(".landing-alone-pin");
    const sticky = section.querySelector<HTMLElement>(".landing-alone-sticky");
    const shell = section.querySelector<HTMLElement>(".landing-alone-shell");
    const shot = section.querySelector<HTMLElement>(".landing-alone-shot");
    const track = section.querySelector<HTMLElement>(".landing-alone-bar-track");
    const lead = section.querySelector<HTMLElement>(".landing-alone-lead");
    if (!pin || !sticky || !shell || !shot || !track || !lead) return;
    const cursors = section.querySelectorAll<HTMLElement>(".landing-alone-cursor");

    let tick = 0;
    let start = 0;
    let range = 1;
    let lastProgress = -1;
    let cursorTravel = 40;

    const setLead = (progress: number) => {
      leadProgressRef.current = progress;
      lead.style.opacity = progress > 0.02 ? "1" : "0";
      leadWakeRef.current?.();
    };

    const clearInline = () => {
      section.classList.remove(
        "is-scrub",
        "is-pinned",
        "is-bar-only",
        "is-open",
        "is-drawing-line",
      );
      shell.style.removeProperty("--alone-unroll");
      track.style.removeProperty("--alone-track");
      track.style.removeProperty("--alone-line-bright");

      shot.style.removeProperty("opacity");
      setLead(1);
      lead.style.removeProperty("opacity");

      cursors.forEach((node) => {
        node.style.removeProperty("opacity");
        node.style.removeProperty("transform");
      });
    };

    const paint = () => {
      tick = 0;

      if (reduceQuery.matches) return;
      const progress = clamp01((start - pin.getBoundingClientRect().top) / range);
      if (progress === lastProgress) return;
      lastProgress = progress;

      const line = easeOutCubic(segment(progress, 0, 0.2));
      const opening = segment(progress, 0.16, 0.74);
      const unroll = opening * opening * (3 - 2 * opening);
      const shotIn = easeOutCubic(segment(progress, 0.2, 0.65));
      const leadIn = easeOutCubic(segment(progress, 0.78, 0.96));

      shell.style.setProperty("--alone-unroll", unroll.toFixed(4));
      track.style.setProperty("--alone-track", (0.12 + line * 0.88).toFixed(4));
      track.style.setProperty("--alone-line-bright", line.toFixed(4));

      section.classList.toggle("is-bar-only", unroll < 0.04);
      section.classList.toggle("is-open", unroll > 0.94);
      section.classList.toggle("is-drawing-line", line < 0.98 && unroll < 0.02);

      shot.style.opacity = (shotIn * unroll).toFixed(3);

      setLead(leadIn);

      cursors.forEach((node, index) => {
        const local = easeOutCubic(
          segment(progress, 0.68 + index * 0.035, 0.94),
        );
        const align = node.classList.contains("is-align-end");
        const fromX = align ? -cursorTravel : cursorTravel;

        node.style.opacity = local.toFixed(3);
        node.style.transform = `translate3d(${(fromX * (1 - local)).toFixed(2)}px, ${(cursorTravel * 0.45 * (1 - local)).toFixed(2)}px, 0)`;
      });
    };

    const queue = () => {
      if (tick) return;
      tick = requestAnimationFrame(paint);
    };

    const measure = () => {
      lastProgress = -1;
      if (reduceQuery.matches) {
        clearInline();
        return;
      }

      section.classList.add("is-scrub");
      const inset = parseFloat(getComputedStyle(sticky).top);
      cursorTravel = window.matchMedia("(max-width: 1024px)").matches ? shot.offsetWidth * 0.05 : 40;
      const height = sticky.offsetHeight;
      const viewport = window.innerHeight;
      const fits = height + inset <= viewport;
      section.classList.toggle("is-pinned", fits);
      if (fits) {
        // Use the same start and end as CSS sticky, including the nav inset.
        start = inset;
        range = pin.offsetHeight - height;
      } else {
        // Keep tall layouts scrollable. Finish before the caption leaves view.
        start = viewport * 0.84;
        range = height + start - viewport * 0.92;
      }
      range = Math.max(1, range);
      if (tick) cancelAnimationFrame(tick);
      paint();
    };

    const onScroll = () => {
      if (!reduceQuery.matches) queue();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(sticky);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    reduceQuery.addEventListener("change", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      reduceQuery.removeEventListener("change", measure);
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
                        width={2824}
                        height={1680}
                        className="landing-alone-shot-img"
                        sizes="(max-width: 1024px) min(90vw, 680px), min(76vw, 1100px)"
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
                      data-cursor={cursor.id}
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
