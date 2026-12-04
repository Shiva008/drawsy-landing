"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import {
  CARD_GROW_END,
  cardGrowProgress,
} from "@/components/marketing/AudienceSection";

/**
 * Scroll story, only while the card block is on screen:
 * 1. The ball drops onto the start of a card.
 * 2. It rolls horizontally with the scroll to that card's end.
 * 3. At a card end the ball drops with gravity and ignores scroll.
 * 4. When it lands, scroll starts fresh from that spot.
 * 5. When the block scrolls away, the ball leaves.
 */

const RADIUS = 14;
/** Scroll distance of the horizontal roll across a card. */
const ROLL_PX = 220;
/** Scroll distance the ball rests after a drop, before the next roll. */
const DROP_PX = 48;
/** How long the gravity drop takes once it leaves the card. */
const FALL_MS = 1040;

type Point = { x: number; y: number };

type Edge = { left: number; right: number; y: number };

function calm(t: number) {
  const p = Math.min(1, Math.max(0, t));
  const smooth = p * p * (3 - 2 * p);
  return p * 0.75 + smooth * 0.25;
}

function edge(card: HTMLElement): Edge {
  const rect = card.getBoundingClientRect();
  return {
    left: rect.left + RADIUS + 10,
    right: rect.right - RADIUS,
    y: rect.top - RADIUS,
  };
}

function mix(from: number, to: number, t: number) {
  return from + (to - from) * calm(t);
}

/** Accelerate like a fall, then ease to rest on the card. */
function fallCurve(t: number) {
  const p = Math.min(1, Math.max(0, t));
  if (p < 0.7) {
    const u = p / 0.7;
    return u * u * 0.78;
  }
  const u = (p - 0.7) / 0.3;
  const settle = 1 - (1 - u) * (1 - u) * (1 - u);
  return 0.78 + settle * 0.22;
}

function place(ball: HTMLElement, point: Point, opacity: number) {
  const roll = (point.x / RADIUS) * (180 / Math.PI);
  ball.style.opacity = String(opacity);
  ball.style.left = `${point.x}px`;
  ball.style.top = `${point.y}px`;
  ball.style.transform = `translate(-50%, -50%) rotate(${roll}deg)`;
}

const subscribe = () => () => {};

export function CascadeBall() {
  const ballRef = useRef<HTMLDivElement>(null);
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  useEffect(() => {
    const ball = ballRef.current;
    if (!ball) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const narrow = window.matchMedia("(max-width: 900px)").matches;
    if (reduce || narrow) return;

    const section = document.querySelector<HTMLElement>(".landing-audience");
    if (!section) return;

    let frame = 0;
    let fall: { card: number; started: number; from: number } | null = null;
    let released = -1;
    let lastLead: number | null = null;
    let still = 0;
    /** Scroll distance ignored while the ball is dropping. */
    let skipped = 0;

    const paint = () => {
      frame = 0;
      const viewHeight = window.innerHeight || 1;
      const viewport =
        section.querySelector<HTMLElement>(
          ".landing-audience-cascade-viewport",
        ) ?? section;
      const bounds = viewport.getBoundingClientRect();
      const cards = [
        ...section.querySelectorAll<HTMLElement>(
          ".landing-audience-cascade-card",
        ),
      ];
      if (cards.length < 4) return;

      const onScreen = bounds.top < viewHeight * 0.96 && bounds.bottom > 64;
      if (!onScreen) {
        fall = null;
        released = -1;
        lastLead = null;
        still = 0;
        skipped = 0;
        ball.style.opacity = "0";
        return;
      }

      const fullLine = viewHeight * CARD_GROW_END;
      const edges = cards.map(edge);
      const lead = fullLine - (edges[0]!.y + RADIUS);
      const gap = edges.map((item) => item.y - edges[0]!.y);

      const steps: {
        card: number;
        rollStart: number;
        rollEnd: number;
        dropStart: number;
        dropEnd: number;
      }[] = [];
      let cursor = 0;
      for (let index = 0; index < cards.length - 1; index += 1) {
        const rollStart = cursor;
        const rollEnd = rollStart + ROLL_PX;
        const dropStart = Math.max(rollEnd, gap[index + 1] ?? rollEnd);
        const dropEnd = dropStart + DROP_PX;
        steps.push({ card: index, rollStart, rollEnd, dropStart, dropEnd });
        cursor = dropEnd;
      }
      const lastRollStart = cursor;
      const lastRollEnd = cursor + ROLL_PX;
      const delta = lastLead === null ? 0 : lead - lastLead;
      const scrolling = Math.abs(delta) > 0.5;
      still = scrolling ? 0 : still + 1;
      const remember = () => {
        lastLead = lead;
      };

      if (fall && delta !== 0) skipped += delta;

      if (fall) {
        const current = edges[fall.card]!;
        const next = edges[fall.card + 1]!;
        const t = Math.min(1, (performance.now() - fall.started) / FALL_MS);
        const dropped = fall.from + (1 - fall.from) * fallCurve(t);
        place(
          ball,
          {
            x: current.right,
            y: current.y + (next.y - current.y) * dropped,
          },
          1,
        );
        if (t < 1) {
          remember();
          requestPaint();
          return;
        }
        skipped = lead - (steps[fall.card]?.dropEnd ?? lead);
        fall = null;
      }

      const story = lead - skipped;

      if (story < 0) {
        const t = cardGrowProgress(edges[0]!.y + RADIUS, viewHeight);
        if (t <= 0) {
          ball.style.opacity = "0";
          remember();
          return;
        }
        const to = { x: edges[0]!.left, y: edges[0]!.y };
        place(
          ball,
          { x: to.x, y: mix(Math.max(80, to.y - 110), to.y, t) },
          Math.min(1, t / 0.35),
        );
        remember();
        return;
      }

      for (const step of steps) {
        const current = edges[step.card]!;
        const next = edges[step.card + 1]!;
        const startX = step.card === 0 ? current.left : edges[step.card - 1]!.right;

        if (story < step.rollEnd) {
          if (released >= step.card) released = step.card - 1;
          const t = (story - step.rollStart) / ROLL_PX;
          place(ball, { x: mix(startX, current.right, t), y: current.y }, 1);
          remember();
          return;
        }

        if (story < step.dropStart) {
          if (released >= step.card) released = step.card - 1;
          place(ball, { x: current.right, y: current.y }, 1);
          remember();
          return;
        }

        if (released < step.card && still >= 6 && story <= step.dropStart + 24) {
          const from = Math.min(
            1,
            Math.max(0, (story - step.dropStart) / DROP_PX),
          );
          released = step.card;
          fall = { card: step.card, started: performance.now(), from };
          place(
            ball,
            { x: current.right, y: current.y + (next.y - current.y) * from },
            1,
          );
          remember();
          requestPaint();
          return;
        }

        if (released < step.card && story < step.dropEnd) {
          remember();
          requestPaint();
        }

        if (story < step.dropEnd) {
          if (released >= step.card) {
            place(ball, { x: current.right, y: next.y }, 1);
            remember();
            return;
          }
          const t = Math.min(1, Math.max(0, (story - step.dropStart) / DROP_PX));
          place(
            ball,
            { x: current.right, y: current.y + (next.y - current.y) * t },
            1,
          );
          remember();
          return;
        }
      }

      const last = edges[edges.length - 1]!;
      const lastStart = edges[edges.length - 2]!.right;
      if (story < lastRollEnd) {
        const t = (story - lastRollStart) / ROLL_PX;
        place(ball, { x: mix(lastStart, last.right, t), y: last.y }, 1);
        remember();
        return;
      }

      place(ball, { x: last.right, y: last.y }, 1);
      remember();
    };

    const requestPaint = () => {
      if (frame) return;
      frame = requestAnimationFrame(paint);
    };

    const onScroll = () => {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      paint();
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", requestPaint);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", requestPaint);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <div ref={ballRef} className="landing-cascade-ball" aria-hidden />,
    document.body,
  );
}
