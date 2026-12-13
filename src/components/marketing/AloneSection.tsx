"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { AloneLead } from "@/components/marketing/AloneLead";

// Arrow tips in the original 2824 × 1680 image, independent of the label size.
const CURSORS = [
  { name: "Adarsh", x: 1520, y: 270, flip: false, from: "#f17634", to: "#f5a275" },
  { name: "Ansh", x: 1220, y: 1266, flip: false, from: "#3670e2", to: "#6390e8" },
  { name: "Malika", x: 846, y: 665, flip: true, from: "#00a835", to: "#00db45" },
  { name: "Shivam", x: 1068, y: 1495, flip: false, from: "#a30939", to: "#dc1745" },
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
    const stage = section.querySelector<HTMLElement>(".landing-alone-stage");
    const shot = section.querySelector<HTMLElement>(".landing-alone-shot");
    const track = section.querySelector<HTMLElement>(".landing-alone-bar-track");
    const lead = section.querySelector<HTMLElement>(".landing-alone-lead");
    if (!pin || !sticky || !stage || !shot || !track || !lead) return;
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
      section.classList.remove("is-scrub", "is-pinned", "is-drawing-line");
      sticky.style.removeProperty("--alone-pin-top");
      stage.style.removeProperty("--alone-unroll");
      shot.style.removeProperty("opacity");
      track.style.removeProperty("--alone-track");
      track.style.removeProperty("--alone-line-bright");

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
      const unroll = easeOutCubic(segment(progress, 0.22, 0.78));
      const shotIn = easeOutCubic(segment(progress, 0.38, 0.82));
      const leadIn = easeOutCubic(segment(progress, 0.76, 0.94));

      stage.style.setProperty("--alone-unroll", unroll.toFixed(4));
      shot.style.opacity = (shotIn * unroll).toFixed(3);
      track.style.setProperty("--alone-track", (0.12 + line * 0.88).toFixed(4));
      track.style.setProperty("--alone-line-bright", line.toFixed(4));

      section.classList.toggle("is-drawing-line", line < 0.98 && unroll < 0.02);

      setLead(leadIn);

      cursors.forEach((node, index) => {
        const local = easeOutCubic(
          segment(progress, 0.8 + index * 0.035, 0.98),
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
      sticky.style.removeProperty("--alone-pin-top");
      const inset = parseFloat(getComputedStyle(sticky).top);
      cursorTravel = Math.min(40, stage.offsetWidth * 0.05);
      const height = sticky.offsetHeight;
      const viewport = window.innerHeight;
      // Pin the roller before drawing. Tall screens of artwork scroll past
      // normally after the projector opens, keeping the caption reachable.
      section.classList.add("is-pinned");
      start = Math.max(inset, Math.round((viewport + inset - height) / 2));
      sticky.style.setProperty("--alone-pin-top", `${start}px`);
      range = Math.max(1, pin.offsetHeight - height);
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
                        alt="Drawsy AI collaboration canvas with AI sidebar"
                        width={2824}
                        height={1680}
                        className="landing-alone-shot-img"
                        sizes="(max-width: 1024px) min(90vw, 680px), min(76vw, 1100px)"
                      />
                      <ul className="landing-alone-cursors" aria-label="Collaborators">
                        {CURSORS.map(({ name, x, y, flip, from, to }) => (
                          <li
                            key={name}
                            className={`landing-alone-cursor is-align-${flip ? "end" : "start"}`}
                            style={{ left: `${100 * x / 2824}%`, top: `${100 * y / 1680}%` }}
                          >
                            <CursorArrow flip={flip} />
                            <span className="landing-alone-cursor-label" style={{ background: `linear-gradient(180deg, ${from}, ${to})` }}>
                              {name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <AloneLead progressRef={leadProgressRef} wakeRef={leadWakeRef} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
