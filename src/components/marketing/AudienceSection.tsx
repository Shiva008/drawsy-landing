"use client";

import { useLayoutEffect, useRef } from "react";

/** Figma Desktop-22 staggered cards — replaces the horizontal audience track */
const CARDS = [
  {
    id: "designers",
    title: "Designers",
    body: "Research, user flows, requirements, references, feedback, and product decisions are scattered across different places.",
    tone: "designers",
    place: "is-designers",
  },
  {
    id: "product-managers",
    title: "Product Managers",
    body: "Requirements, customer feedback, metrics, roadmaps, dependencies, and team discussions create a huge web of context.",
    tone: "product-managers",
    place: "is-product-managers",
  },
  {
    id: "developers",
    title: "Developers",
    body: "Code, architecture, APIs, infrastructure, tickets, and documentation rarely tell the whole story in one place.",
    tone: "developers",
    place: "is-developers",
  },
  {
    id: "everyone-else",
    title: "Everyone Else",
    body: "Sometimes you just have a lot of information and need to understand it.",
    tone: "everyone",
    place: "is-everyone",
  },
] as const;

/** Same window the bouncing ball uses, so a landing matches a finished card. */
export const CARD_GROW_START = 0.98;
export const CARD_GROW_END = 0.8;

export function cardGrowProgress(top: number, viewHeight: number) {
  const start = viewHeight * CARD_GROW_START;
  const end = viewHeight * CARD_GROW_END;
  const span = start - end || 1;
  return Math.min(1, Math.max(0, (start - top) / span));
}

export function AudienceSection() {
  const cascadeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const cascade = cascadeRef.current;
    if (!cascade) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return;

    const cards = Array.from(cascade.querySelectorAll<HTMLElement>(".landing-audience-cascade-card"));
    const lastProgress: number[] = [];
    let frame = 0;
    const paint = () => {
      frame = 0;
      const viewHeight = window.innerHeight || 1;
      const progress = cards.map((card) =>
        cardGrowProgress(card.getBoundingClientRect().top, viewHeight),
      );
      cards.forEach((card, index) => {
        const value = progress[index];
        if (value === lastProgress[index]) return;
        lastProgress[index] = value;
        card.style.transform = `scale(${(0.78 + 0.22 * value).toFixed(3)})`;
        card.style.opacity = (0.7 + 0.3 * value).toFixed(3);
      });
    };
    const requestPaint = () => {
      if (frame) return;
      frame = requestAnimationFrame(paint);
    };

    cascade.classList.add("is-scrub");
    paint();
    window.addEventListener("scroll", requestPaint, { passive: true });
    window.addEventListener("resize", requestPaint);

    return () => {
      window.removeEventListener("scroll", requestPaint);
      window.removeEventListener("resize", requestPaint);
      if (frame) cancelAnimationFrame(frame);
      cascade.classList.remove("is-scrub");
      cards.forEach((card) => {
        card.style.removeProperty("transform");
        card.style.removeProperty("opacity");
      });
    };
  }, []);

  return (
    <section className="landing-audience" aria-label="Use case cards">
      <div className="landing-audience-cascade-viewport">
        <div
          ref={cascadeRef}
          className="landing-audience-cascade"
          role="list"
        >
          {CARDS.map((card) => (
            <article
              key={card.id}
              className={`landing-audience-cascade-card tone-${card.tone} ${card.place}`}
              role="listitem"
            >
              <h3 className="landing-audience-cascade-title">{card.title}</h3>
              <p className="landing-audience-cascade-body">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
