"use client";

import { useLayoutEffect, useRef } from "react";
import { TogetherLines } from "@/components/marketing/TogetherLines";
import { TogetherChooseAi } from "@/components/marketing/TogetherChooseAi";

const STEPS = [
  {
    id: "idea",
    title: "Start with an idea",
    body: "Describe what you want to create in your own words. It can be a diagram, workflow, chart or anything you have in mind.",
    media: "is-idea",
    image: "/start_an_idea.png",
  },
  {
    id: "ai",
    title: "Choose your AI",
    body: "Pick a supported AI model or connect your own to power your creation.",
    media: "is-ai",
  },
  {
    id: "together",
    title: "Watch it come together",
    body: "Drawsy turns your instructions into a visual output, bringing your idea to life.",
    media: "is-together",
    image: "/watchit_all_together.png",
  },
  {
    id: "yours",
    title: "Make it yours",
    body: "Refine, edit and rearrange the result. You're always in control of the final output",
    media: "is-yours",
    image: "/make_it_yours.png",
  },
] as const;

/** Unscaled artboard height while one card is on stage (padding + header + card). */
const STAGE_H = 860;

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

/**
 * Each step holds, then the next card rises into the same slot.
 * `progress` is 0 at the pin start and 1 at the pin end.
 */
function focusIndex(progress: number, count: number) {
  const gaps = Math.max(1, count - 1);
  const hold = 0.46;
  const p = Math.min(clamp01(progress) * gaps, gaps - 1e-4);
  const slot = Math.floor(p);
  const local = p - slot;
  const t = local <= hold ? 0 : (local - hold) / (1 - hold);
  return slot + easeOutCubic(t);
}

/** Frame 170 — Okay, But How Does It All Come Together? */
export function ContextSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrowQuery = window.matchMedia("(max-width: 900px)");
    const viewport = section.querySelector<HTMLElement>(
      ".landing-together-viewport",
    );
    const steps = () =>
      section.querySelectorAll<HTMLElement>(".landing-together-step");

    let frame = 0;

    const clearInline = () => {
      section.classList.remove("is-scrub");
      viewport?.style.removeProperty("--together-fit");
      steps().forEach((step) => {
        step.classList.remove("is-current");
        const card = step.querySelector<HTMLElement>(".landing-together-card");
        card?.style.removeProperty("transform");
        card?.style.removeProperty("opacity");
        card?.style.removeProperty("z-index");
        card?.style.removeProperty("pointer-events");
      });
    };

    const paint = () => {
      frame = 0;
      if (reduceQuery.matches || narrowQuery.matches || !viewport) {
        clearInline();
        return;
      }

      section.classList.add("is-scrub");
      const viewHeight = window.innerHeight || 1;
      const fit = Math.min(
        1,
        (section.clientWidth || 1) / 1440,
        viewHeight / STAGE_H,
      );
      viewport.style.setProperty("--together-fit", fit.toFixed(4));

      const range = Math.max(1, section.offsetHeight - viewHeight);
      const progress = clamp01(-section.getBoundingClientRect().top / range);
      const focus = focusIndex(progress, STEPS.length);

      steps().forEach((step, index) => {
        const delta = index - focus;
        const travel = Math.min(1, Math.max(0, delta));
        let opacity = 1;
        if (delta < 0) {
          const covered = Math.min(1, -delta);
          opacity =
            covered < 0.62 ? 1 : Math.max(0, 1 - (covered - 0.62) / 0.38);
        } else if (delta > 0) {
          opacity = delta > 1 ? 0 : Math.min(1, (1 - delta) / 0.18);
        }
        const card = step.querySelector<HTMLElement>(".landing-together-card");
        if (!card) return;
        card.style.transform = `translate3d(0, ${(travel * 112).toFixed(2)}%, 0)`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(index + 1);
        card.style.pointerEvents = Math.abs(delta) < 0.45 ? "auto" : "none";
        step.classList.toggle("is-current", Math.abs(delta) < 0.5);
      });
    };

    const requestPaint = () => {
      if (frame) return;
      frame = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", requestPaint, { passive: true });
    window.addEventListener("resize", requestPaint);
    reduceQuery.addEventListener("change", requestPaint);
    narrowQuery.addEventListener("change", requestPaint);

    return () => {
      window.removeEventListener("scroll", requestPaint);
      window.removeEventListener("resize", requestPaint);
      reduceQuery.removeEventListener("change", requestPaint);
      narrowQuery.removeEventListener("change", requestPaint);
      if (frame) cancelAnimationFrame(frame);
      clearInline();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="landing-together"
      id="how-it-works"
      aria-labelledby="landing-together-title"
    >
      <div className="landing-together-viewport">
        <div className="landing-together-artboard">
          <header className="landing-together-header" data-reveal>
            <h2 id="landing-together-title" className="landing-together-heading">
              Okay, But How Does It All Come{" "}
              <span className="landing-together-heading-word">Together</span>?
            </h2>
            <p className="landing-together-lead">
              A few simple steps are all it takes to turn your thoughts into
              something tangible.
            </p>
          </header>

          <ol className="landing-together-list">
            {STEPS.map((step) => (
              <li key={step.id} className="landing-together-step">
                <span className="landing-together-rail" aria-hidden>
                  <span className="landing-together-dot" />
                </span>
                <article className="landing-together-card">
                  <TogetherLines id={step.id} />
                  <div className="landing-together-copy">
                    <h3 className="landing-together-card-title">{step.title}</h3>
                    <p className="landing-together-card-body">{step.body}</p>
                  </div>
                  <div
                    className={`landing-together-media ${step.media}`}
                    aria-hidden
                  >
                    {step.id === "ai" ? (
                      <TogetherChooseAi />
                    ) : (
                      <img src={step.image} alt="" />
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
