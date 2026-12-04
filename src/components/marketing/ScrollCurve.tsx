"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties, type ReactNode, type Ref } from "react";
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
      bend: "C954 1859 650 1990",
      end: [-67.5, 2048],
    },
  ],
};

const mobileStory: Story = {
  width: 420,
  height: 1275,
  stroke: 14,
  start: [-24, 58],
  pen: [75, 58],
  legs: [
    {
      checkpoint: "eyes",
      cardAt: 0.7,
      bend: "C155 58 345 43 399 73 C425 86 419 125 417 169 C414 248 374 322 290 335 C221 346 180 366",
      end: [135, 413],
    },
    {
      checkpoint: "emoji",
      cardAt: 0.56,
      bend: "C102 446 33 432 7 462 C-9 481 2 515 2 549 C2 634 30 701 121 718 C189 735 254 754",
      end: [333, 817],
    },
    {
      checkpoint: "orion",
      cardAt: 0.82,
      bend: "C392 865 414 839 418 903 C422 999 389 1078",
      end: [293, 1103],
    },
    {
      bend: "C197 1128 104 1189",
      end: [-24, 1198],
    },
  ],
};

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

const landmarks = {
  ...positions(desktopStory, ""),
  ...positions(mobileStory, "mobile-"),
} as CSSProperties;

export function ScrollCurve({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const desktopRef = useRef<SVGSVGElement>(null);
  const mobileRef = useRef<SVGSVGElement>(null);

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
      if (motion.matches) return;

      const { top, width, height } = track.getBoundingClientRect();
      if (!width || !height) return;

      const compact = width <= 680;
      const story = compact ? mobileStory : desktopStory;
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
  }, []);

  return (
    <div ref={trackRef} id="scroll-curve" className={styles.track} style={landmarks}>
      <CurvePath svgRef={desktopRef} className={styles.desktopPath} story={desktopStory} />
      <CurvePath svgRef={mobileRef} className={styles.mobilePath} story={mobileStory} />
      <span className={styles.entry} aria-hidden="true" />
      {children}
      <Image
        src="/assets/curve-pen.svg"
        alt=""
        width={120}
        height={120}
        loading="eager"
        className={styles.pen}
      />
      <CurveEyes />
      <span className={styles.emoji} aria-hidden="true">
        <Image
          src="/assets/curve-emoji.png"
          alt=""
          width={612}
          height={612}
          unoptimized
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
}: {
  svgRef: Ref<SVGSVGElement>;
  className: string;
  story: Story;
}) {
  const bends = story.legs.map(({ bend, end }) => `${bend} ${end.join(" ")}`);
  const lead = `M${story.start.join(" ")} L${story.pen.join(" ")}`;

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox={`0 0 ${story.width} ${story.height}`}
      preserveAspectRatio="none"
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
          strokeDasharray="1 1"
          strokeDashoffset="1"
        />
      ))}
    </svg>
  );
}
