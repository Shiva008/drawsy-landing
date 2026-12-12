"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type Ref } from "react";
import styles from "./ScrollCurve.module.css";

type Point = readonly [x: number, y: number];
type Checkpoint = "eyes" | "emoji" | "orion";

type Story = {
  width: number;
  height: number;
  stroke: number;
  start: Point;
  pen: Point;
  legs: readonly {
    checkpoint?: Checkpoint;
    cardAt?: number;
    bend: string;
    end: Point;
  }[];
};

const desktopStory: Story = {
  width: 1440,
  height: 2205,
  stroke: 50,
  start: [-64, 139],
  pen: [170, 139],
  legs: [
    {
      checkpoint: "eyes",
      cardAt: 0.51,
      bend: "C445 139 1274 125 1274 445 C1274 616 1125 837 926 837 C737 837 545 672",
      end: [386, 683],
    },
    {
      checkpoint: "emoji",
      cardAt: 0.145,
      bend: "C290 692 247 842 247 1038 C247 1278 324 1382 478 1362 C678 1337 945 1188 1103 1211 C1146 1217 1184 1234",
      end: [1209, 1262],
    },
    {
      checkpoint: "orion",
      cardAt: 0.65,
      bend: "C1262 1321 1271 1400 1254 1500 C1234 1617 1152 1721",
      end: [1053, 1790],
    },
    {
      bend: "C954 1859 550 2048",
      end: [0, 2048],
    },
  ],
};

// The mobile story follows the actual card centres. Text wrapping, font
// changes and zoom can all move a card without changing the screen width.
function measureStory(track: HTMLElement): Story {
  const width = track.clientWidth;
  const height = track.clientHeight;
  const cards = Array.from(track.querySelectorAll<HTMLElement>(`.${styles.card}`));
  const [y1, y2, y3] = cards.map(card => card.offsetTop + card.offsetHeight / 2);
  const last = cards[2];
  const x3 = last.offsetLeft + last.offsetWidth / 2;
  const stroke = Math.min(14, width * .024);
  const left = width * .045;
  const right = width - left;
  // Quarter circles join the straight runs tangentially. Keep the crossovers
  // level with the artwork even when the text above wraps onto another line.
  const radius = Math.min(width * .18, 104);
  const arc = (sweep: 0 | 1) => `A${radius} ${radius} 0 0 ${sweep}`;
  const pen: Point = [width * .18, 48];
  return {
    width, height, stroke,
    start: [-stroke, pen[1]],
    pen,
    legs: [
      {
        checkpoint: "eyes", cardAt: .71,
        bend: `H${right - radius} ${arc(1)} ${right} ${pen[1] + radius}
          V${y1 - radius} ${arc(1)} ${right - radius} ${y1} L`,
        end: [width * .28, y1],
      },
      {
        checkpoint: "emoji", cardAt: .63,
        bend: `H${left + radius} ${arc(0)} ${left} ${y1 + radius}
          V${y2 - radius} ${arc(0)} ${left + radius} ${y2} L`,
        end: [width * .72, y2],
      },
      {
        checkpoint: "orion", cardAt: .84,
        bend: `H${right - radius} ${arc(1)} ${right} ${y2 + radius}
          V${y3 - radius} ${arc(1)} ${right - radius} ${y3} L`,
        end: [x3, y3],
      },
      { bend: "L", end: [-stroke, y3] },
    ],
  };
}

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

// The artwork and the path endpoints share the same coordinates at each breakpoint.
function positions(story: Story, prefix: string): Record<string, string> {
  const points = [{ checkpoint: "pen", end: story.pen }, ...story.legs];
  return Object.fromEntries(points.flatMap(({ checkpoint, end: [x, y] }) =>
    checkpoint ? [
      [`--${prefix}${checkpoint}-x`, `${x * 100 / story.width}%`],
      [`--${prefix}${checkpoint}-y`, `${y * 100 / story.height}%`],
    ] : [],
  ));
}

const landmarks = positions(desktopStory, "");

export function ScrollCurve({ children }: { children: ReactNode }) {
  const [mobileStory, setMobileStory] = useState<Story | null>(null);
  const [gutter, setGutter] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const desktopRef = useRef<SVGSVGElement>(null);
  const mobileRef = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const section = track?.parentElement;
    if (!track || !section) return;
    const measure = () => {
      if (mobileRef.current?.clientWidth) {
        setMobileStory(measureStory(track));
      } else {
        // The artwork stays centered. Extend its horizontal ends in SVG units
        // through the gutters, even when only the outer section resizes.
        const width = track.getBoundingClientRect().width;
        const margin = (section.getBoundingClientRect().width - width) / 2;
        setGutter(width ? Math.max(0, margin * desktopStory.width / width) : 0);
        setMobileStory(null);
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    observer.observe(track);
    track.querySelectorAll(`.${styles.copy}`).forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const desktop = desktopRef.current;
    const mobile = mobileRef.current;
    if (!track || !desktop || !mobile) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopPaths = desktop.querySelectorAll<SVGPathElement>("[data-curve-leg]");
    const mobilePaths = mobile.querySelectorAll<SVGPathElement>("[data-curve-leg]");
    let frame: number | null = null;
    let lastStory: Story | undefined;
    let lastPlayhead = -1;

    const paint = () => {
      frame = null;
      if (motion.matches) {
        track.style.removeProperty("--entry-progress");
        lastPlayhead = -1;
        return;
      }

      const { top, width, height } = track.getBoundingClientRect();
      if (!width || !height) return;

      const compact = mobile.clientWidth > 0;
      const story = compact ? mobileStory : desktopStory;
      if (!story) return;
      const paths = compact ? mobilePaths : desktopPaths;
      const position = (window.innerHeight * 0.74 - top) * story.height / height;
      const finish = story.legs[story.legs.length - 1].end[1];
      const entryStart = story.pen[1] * 0.3;
      const playhead = Math.min(finish, Math.max(entryStart, position));
      if (story === lastStory && playhead === lastPlayhead) return;
      lastStory = story;
      lastPlayhead = playhead;

      const entryProgress = clamp((playhead - entryStart) / (story.pen[1] - entryStart));
      track.style.setProperty("--entry-progress", entryProgress.toFixed(4));
      track.toggleAttribute("data-pen-reached", entryProgress === 1);

      story.legs.forEach(({ checkpoint, cardAt, end }, index) => {
        if (!checkpoint) return;

        const start = story.legs[index - 1]?.end ?? story.pen;
        const progress = clamp((playhead - start[1]) / (end[1] - start[1]));
        const path = paths[index];
        const offset = (1 - progress).toFixed(4);

        if (path.getAttribute("stroke-dashoffset") !== offset) {
          path.setAttribute("stroke-dashoffset", offset);
          path.toggleAttribute("data-drawing", offset !== "1.0000");
        }

        if (cardAt !== undefined) {
          track.toggleAttribute(`data-card-${index + 1}-reached`, progress >= cardAt);
        }

        if (checkpoint === "emoji") {
          track.toggleAttribute("data-eyes-follow", progress >= 0.045);
        }

        // The exit and artwork start their transitions when the fill reaches the landmark.
        track.toggleAttribute(`data-${checkpoint}-reached`, offset === "0.0000");
      });
    };

    const queuePaint = () => {
      if (frame === null) frame = window.requestAnimationFrame(paint);
    };

    paint();
    const resize = new ResizeObserver(queuePaint);
    resize.observe(track);
    window.addEventListener("scroll", queuePaint, { passive: true });
    window.addEventListener("resize", queuePaint);
    motion.addEventListener("change", queuePaint);

    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", queuePaint);
      window.removeEventListener("resize", queuePaint);
      motion.removeEventListener("change", queuePaint);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [mobileStory]);

  const layout = mobileStory
    ? { ...landmarks, ...positions(mobileStory, "mobile-") }
    : landmarks;

  return (
    <div ref={trackRef} id="scroll-curve" className={styles.track} style={layout as CSSProperties}>
      <CurvePath svgRef={desktopRef} className={styles.desktopPath} story={desktopStory} gutter={gutter} />
      <CurvePath svgRef={mobileRef} className={styles.mobilePath} story={mobileStory ?? desktopStory} />
      <span className={styles.entry} aria-hidden="true" />
      {children}
      <Image
        src="/assets/curve-pen.svg"
        alt=""
        width={120}
        height={120}
        className={styles.pen}
      />
      <CurveEyes />
      <span className={styles.emoji} aria-hidden="true">
        <Image
          src="/assets/curve-emoji.webp"
          alt=""
          width={270}
          height={270}
          sizes="(max-width: 767px) clamp(54px, 13vw, 86px), min(11vw, 141px)"
        />
      </span>
    </div>
  );
}

function CurveEyes() {
  return (
    <svg className={styles.eyes} viewBox="0 0 222 200" width="222" height="200" aria-hidden="true" focusable="false">
      {[{ x: 77, y: 110 }, { x: 145, y: 93 }].map(({ x, y }) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(-13)`}>
          <g className={styles.eyelid}>
            <ellipse rx="32" ry="43" fill="#161616" />
            <ellipse rx="26.7" ry="37.5" fill="#fff" />
            <g className={styles.pupil}>
              <ellipse cx="9.5" cy="-1" rx="15" ry="20" fill="#161616" />
              <circle cx="10" cy="-13.5" r="3.6" fill="#fff" />
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}

function CurvePath({
  svgRef,
  className,
  story,
  gutter = 0,
}: {
  svgRef: Ref<SVGSVGElement>;
  className: string;
  story: Story;
  gutter?: number;
}) {
  const bends = story.legs.map(({ bend, end, checkpoint }) => {
    // Continue the final Bézier along its horizontal tangent. The round cap
    // stays outside the section throughout the completed state.
    const tail = !checkpoint && story === desktopStory ? ` H${-gutter - story.stroke}` : "";
    return `${bend} ${end.join(" ")}${tail}`;
  });
  const lead = `M${story.start[0] - gutter} ${story.start[1]} L${story.pen.join(" ")}`;

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox={`0 0 ${story.width} ${story.height}`}
      preserveAspectRatio={story === desktopStory ? "none" : "xMidYMid meet"}
      fill="none"
      strokeWidth={story.stroke}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path className={styles.guide} d={`${lead} ${bends.join(" ")}`} />
      {story.legs.map(({ checkpoint }, index) => (
        <path
          key={checkpoint ?? "exit"}
          data-curve-leg={checkpoint ?? "exit"}
          className={checkpoint ? styles.fill : `${styles.fill} ${styles.exit}`}
          d={`M${(story.legs[index - 1]?.end ?? story.pen).join(" ")} ${bends[index]}`}
          pathLength="1"
          strokeDasharray="1 2"
          strokeDashoffset="1"
        />
      ))}
    </svg>
  );
}
