"use client";

import Image from "next/image";
import { CanvasLink } from "@/components/auth/CanvasLink";
import { useEffect, useRef, useState } from "react";
import { authConfig } from "@/config/auth";
import {
  MAGENTA_BOX_CENTER_X,
  MAGENTA_BOX_CENTER_Y,
  MAGENTA_BOX_SIZE,
  MAGENTA_FRAME_H,
  MAGENTA_TILE,
  MAGENTA_TILES,
  type MagentaOrbitTile,
} from "./magenta-tiles";

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const ORBIT_BOX_CX = MAGENTA_BOX_CENTER_X;
const ORBIT_BOX_CY = MAGENTA_BOX_CENTER_Y;
const ORBIT_BOX_SIZE = MAGENTA_BOX_SIZE;

/** Closed box sits right of the copy column with a clear gap. */
const LIB_BOX_SIZE = 440;
const LIB_BOX_LEFT = 780;
const LIB_BOX_TOP = (MAGENTA_FRAME_H - LIB_BOX_SIZE) / 2;

function iconSlotStyle(tile: MagentaOrbitTile) {
  return {
    left: `calc(${tile.iconLeft} / ${MAGENTA_TILE} * 100%)`,
    top: `calc(${tile.iconTop} / ${MAGENTA_TILE} * 100%)`,
    width: `calc(${tile.iconW} / ${MAGENTA_TILE} * 100%)`,
    height: `calc(${tile.iconH} / ${MAGENTA_TILE} * 100%)`,
  };
}

function easeInCubic(t: number) {
  return t * t * t;
}

/** Open-box mouth sits above the image center, in the cavity between the flaps. */
const MOUTH_LEFT = ORBIT_BOX_CX - MAGENTA_TILE / 2;
const MOUTH_TOP =
  ORBIT_BOX_CY - ORBIT_BOX_SIZE * 0.16 - MAGENTA_TILE / 2;

/** 1 orbit → 2 drop into the open mouth → 3 lid closes → 4 library copy. */
const DROP_START = 0.08;
const DROP_END = 0.58;
const CLOSE_START = 0.6;
const CLOSE_END = 0.78;
const LIBRARY_START = 0.8;

function tileMotion(
  tile: MagentaOrbitTile,
  index: number,
  progress: number,
): { artLeft: number; artTop: number; opacity: number; scale: number; zIndex: number } {
  const span = clamp01((progress - DROP_START) / (DROP_END - DROP_START));
  const slot = 0.45;
  const start =
    (index / Math.max(1, MAGENTA_TILES.length - 1)) * (1 - slot);
  const local = clamp01((span - start) / slot);
  const t = easeInCubic(local);

  const left = tile.left + (MOUTH_LEFT - tile.left) * t;
  const top = tile.top + (MOUTH_TOP - tile.top) * t;
  const into = clamp01((t - 0.8) / 0.2);
  const opacity = progress >= DROP_END ? 0 : 1 - into;
  const scale = 1 - t * 0.08 - into * 0.78;

  return {
    artLeft: left,
    artTop: top,
    opacity,
    scale: Math.max(0.08, scale),
    zIndex: t > 0.82 ? 1 : 4,
  };
}

function boxMotion(progress: number) {
  const closeSpan = clamp01((progress - CLOSE_START) / (CLOSE_END - CLOSE_START));
  const close = easeInOutCubic(closeSpan);

  return {
    openOpacity: 1 - close,
    closedOpacity: close,
    flapTilt: close * 26,
    openScale: 1 - close * 0.06,
    boxLift: close * 4,
  };
}

function libraryMotion(progress: number) {
  const reveal = clamp01((progress - LIBRARY_START) / (1 - LIBRARY_START));
  const t = easeInOutCubic(reveal);

  const libCx = LIB_BOX_LEFT + LIB_BOX_SIZE / 2;
  const libCy = LIB_BOX_TOP + LIB_BOX_SIZE / 2;
  const cx = ORBIT_BOX_CX + (libCx - ORBIT_BOX_CX) * t;
  const cy = ORBIT_BOX_CY + (libCy - ORBIT_BOX_CY) * t;
  const size = ORBIT_BOX_SIZE + (LIB_BOX_SIZE - ORBIT_BOX_SIZE) * t;

  const headlineT = easeInOutCubic(clamp01((t - 0.08) / 0.42));
  const leadT = easeInOutCubic(clamp01((t - 0.18) / 0.42));
  const ctaT = easeInOutCubic(clamp01((t - 0.28) / 0.42));

  return {
    reveal: t,
    orbitFade: progress < DROP_END ? 1 : 0,
    box: { cx, cy, size },
    headline: {
      opacity: headlineT,
      transform: `translateY(${(1 - headlineT) * 32}px)`,
    },
    lead: {
      opacity: leadT,
      transform: `translateY(${(1 - leadT) * 24}px)`,
    },
    cta: {
      opacity: ctaT,
      transform: `translateY(${(1 - ctaT) * 20}px) scale(${0.96 + ctaT * 0.04})`,
    },
  };
}

type StageMap = {
  tile: number;
  pad: number;
  scaleX: number;
  scaleY: number;
  left: number;
  top: number;
};

function orbitBounds() {
  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;
  for (const tile of MAGENTA_TILES) {
    left = Math.min(left, tile.left);
    top = Math.min(top, tile.top);
    right = Math.max(right, tile.left + MAGENTA_TILE);
    bottom = Math.max(bottom, tile.top + MAGENTA_TILE);
  }
  return { left, top, width: right - left, height: bottom - top };
}

const ORBIT_BOUNDS = orbitBounds();

/** Spread the tile cluster across the real viewport instead of letterboxing 1440×1104. */
function buildStage(width: number, height: number): StageMap {
  const pad = 18;
  const innerW = Math.max(160, width - pad * 2);
  const innerH = Math.max(160, height - pad * 2);
  const spanW = Math.max(1, ORBIT_BOUNDS.width - MAGENTA_TILE);
  const spanH = Math.max(1, ORBIT_BOUNDS.height - MAGENTA_TILE);
  const tile = Math.min(
    (MAGENTA_TILE / ORBIT_BOUNDS.width) * innerW,
    innerH * 0.46,
  );

  return {
    tile: Math.round(tile * 100) / 100,
    pad,
    scaleX: Math.round(((innerW - tile) / spanW) * 1000) / 1000,
    scaleY: Math.round(((innerH - tile) / spanH) * 1000) / 1000,
    left: ORBIT_BOUNDS.left,
    top: ORBIT_BOUNDS.top,
  };
}

function mapTopLeft(artX: number, artY: number, stage: StageMap) {
  return {
    left: stage.pad + (artX - stage.left) * stage.scaleX,
    top: stage.pad + (artY - stage.top) * stage.scaleY,
  };
}

function mapSquare(cx: number, cy: number, artSize: number, stage: StageMap) {
  const size = artSize * (stage.tile / MAGENTA_TILE);
  const point = mapTopLeft(cx, cy, stage);
  return {
    left: `${point.left - size / 2}px`,
    top: `${point.top - size / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
  };
}

/** Scroll story: orbit → icons fall into the open box → lid closes. */
export function ConnectedMagentaScene() {
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [isNarrow, setIsNarrow] = useState(false);
  const [stage, setStage] = useState(() => buildStage(1215, 677));

  useEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;

    const media = window.matchMedia("(max-width: 900px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncStageFit = () => {
      const viewport = viewportRef.current;
      if (!viewport) return;

      if (media.matches || reduce.matches) return;

      const next = buildStage(viewport.clientWidth, viewport.clientHeight);
      setStage((prev) =>
        prev.tile === next.tile &&
        prev.scaleX === next.scaleX &&
        prev.scaleY === next.scaleY
          ? prev
          : next,
      );
    };

    const update = () => {
      setIsNarrow(media.matches);
      const isReduced = media.matches || reduce.matches;
      setReduced(isReduced);
      syncStageFit();

      if (isReduced) {
        setProgress(1);
        return;
      }

      const rect = pin.getBoundingClientRect();
      const scrollRange = Math.max(1, pin.offsetHeight - window.innerHeight);
      setProgress(clamp01(-rect.top / scrollRange));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    media.addEventListener("change", update);
    reduce.addEventListener("change", update);

    const viewport = viewportRef.current;
    let resizeObserver: ResizeObserver | undefined;
    if (viewport && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(syncStageFit);
      resizeObserver.observe(viewport);
    }

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      media.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
      resizeObserver?.disconnect();
    };
  }, []);

  const box = boxMotion(progress);
  const library = reduced
    ? {
        reveal: 1,
        orbitFade: 0.12,
        box: {
          cx: LIB_BOX_LEFT + LIB_BOX_SIZE / 2,
          cy: LIB_BOX_TOP + LIB_BOX_SIZE / 2,
          size: LIB_BOX_SIZE,
        },
        headline: { opacity: 1, transform: "none" },
        lead: { opacity: 1, transform: "none" },
        cta: { opacity: 1, transform: "none" },
      }
    : libraryMotion(progress);
  const boxScale =
    progress < 0.08
      ? 1
      : 1 +
        easeInOutCubic(clamp01((progress - 0.08) / 0.25)) *
          0.06 *
          (1 - library.reveal * 0.65);

  return (
    <div ref={pinRef} className="landing-connected-magenta-pin">
      <div className="landing-connected-magenta-inner landing-connected-magenta-sticky">
        <div ref={viewportRef} className="landing-connected-magenta-viewport">
          <div className="landing-connected-magenta-frame">
          <div
            className="landing-connected-magenta-library"
            aria-hidden={library.reveal < 0.2}
            style={{
              visibility: library.reveal < 0.08 ? "hidden" : "visible",
            }}
          >
            <div className="landing-connected-magenta-library-copy">
              <h2
                className="landing-connected-magenta-library-headline"
                style={library.headline}
              >
                Why Start From Scratch? Explore Our Library.
              </h2>
              <p
                className="landing-connected-magenta-library-lead"
                style={library.lead}
              >
                Explore ready-to-use assets, templates and resources to make
                your creative process faster and easier.
              </p>
              <CanvasLink
                href={authConfig.routes.signup}
                className="landing-connected-magenta-library-cta"
                style={library.cta}
                tabIndex={library.reveal > 0.45 ? 0 : -1}
              >
                <span className="landing-connected-magenta-library-cta-label">
                  Explore Drawsy AI Now
                </span>
              </CanvasLink>
            </div>
          </div>

          <div
            className="landing-connected-magenta-center"
            style={{
              zIndex: progress >= LIBRARY_START ? 5 : 3,
              ...(isNarrow || reduced
                ? {}
                : {
                    ...mapSquare(
                      library.box.cx,
                      library.box.cy,
                      library.box.size,
                      stage,
                    ),
                    transform: "none",
                  }),
            }}
          >
            <div className="landing-connected-magenta-box" aria-hidden>
              <Image
                src="/icons/mainbox.png"
                alt=""
                width={320}
                height={320}
                className="landing-connected-magenta-hero landing-connected-magenta-hero-open"
                sizes="(max-width: 900px) 200px, 320px"
                priority
                style={{
                  opacity: reduced ? 0 : box.openOpacity,
                  transform: `translateY(${-box.boxLift}px) rotateX(${box.flapTilt}deg) scale(${box.openScale * boxScale})`,
                }}
              />
              <Image
                src="/icons/closed box.png"
                alt=""
                width={320}
                height={320}
                className="landing-connected-magenta-hero landing-connected-magenta-hero-closed"
                sizes="(max-width: 900px) 200px, 320px"
                style={{
                  opacity: reduced ? 1 : box.closedOpacity,
                  transform: `translateY(${-box.boxLift}px) scale(${boxScale})`,
                }}
              />
            </div>
          </div>

          <ul
            className="landing-connected-magenta-tiles"
            aria-label="Integrations"
            style={{
              opacity: library.orbitFade,
              pointerEvents: library.reveal > 0.4 ? "none" : undefined,
            }}
          >
            {MAGENTA_TILES.map((tile, index) => {
              const motion = tileMotion(tile, index, progress);
              const placed = mapTopLeft(motion.artLeft, motion.artTop, stage);

              return (
                <li
                  key={tile.id}
                  className="landing-connected-magenta-tile"
                  style={
                    isNarrow || reduced
                      ? { opacity: reduced ? 0 : motion.opacity }
                      : {
                          left: `${placed.left}px`,
                          top: `${placed.top}px`,
                          width: `${stage.tile}px`,
                          height: `${stage.tile}px`,
                          opacity: motion.opacity,
                          transform: `scale(${motion.scale})`,
                          zIndex: motion.zIndex,
                        }
                  }
                >
                  <span
                    className="landing-connected-magenta-icon-slot"
                    style={iconSlotStyle(tile)}
                  >
                    <Image
                      src={tile.src}
                      alt=""
                      width={tile.iconW}
                      height={tile.iconH}
                      className="landing-connected-magenta-icon"
                      sizes="76px"
                    />
                  </span>
                  <span className="sr-only">{tile.title}</span>
                </li>
              );
            })}
          </ul>
          </div>
        </div>
      </div>
    </div>
  );
}