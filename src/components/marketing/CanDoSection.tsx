"use client";

import { useLayoutEffect, useRef } from "react";
import {
  CanDoPrompt,
  CANDO_PROMPT,
} from "@/components/marketing/CanDoPrompt";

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

/** “And, What can you actually do with drawsy?” → handoff to Clarity diagram. */
export function CanDoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrowQuery = window.matchMedia("(max-width: 899px)");
    const pin = section.querySelector<HTMLElement>(".landing-cando-pin");
    const sticky = section.querySelector<HTMLElement>(".landing-cando-sticky");
    const title = section.querySelector<HTMLElement>(".landing-cando-title");
    const box = section.querySelector<HTMLElement>(".landing-cando-prompt");

    const clarity = document.querySelector<HTMLElement>("#clarity");
    const clarityVisual = clarity?.querySelector<HTMLElement>(
      ".landing-clarity-visual",
    );
    const clarityCopy = clarity?.querySelector<HTMLElement>(
      ".landing-clarity-copy",
    );

    let frame = 0;
    let lastClick = false;
    let lastCount = -1;
    let lastTyping = false;
    let handoffDone = false;

    const typedNode = section.querySelector<HTMLElement>(".landing-cando-prompt-typed");
    const promptText = section.querySelector<HTMLElement>(".landing-cando-prompt-text");
    const send = section.querySelector<HTMLElement>(".landing-cando-send");

    const clearClarity = (revealed: boolean) => {
      clarity?.style.removeProperty("opacity");
      clarity?.style.removeProperty("visibility");
      clarity?.style.removeProperty("pointer-events");
      clarityVisual?.style.removeProperty("opacity");
      clarityVisual?.style.removeProperty("transform");
      clarityVisual?.style.removeProperty("filter");
      clarityVisual?.classList.toggle("is-handoff-revealed", revealed);
      clarityCopy?.style.removeProperty("opacity");
      clarityCopy?.style.removeProperty("transform");
      clarityCopy?.classList.toggle("is-handoff-revealed", revealed);
      if (revealed) {
        clarityVisual?.classList.add("is-revealed");
        clarityCopy?.classList.add("is-revealed");
      }
    };

    const resetUi = () => {
      section.classList.remove("is-scrub", "is-handoff");
      title?.style.removeProperty("opacity");
      title?.style.removeProperty("transform");
      if (box) {
        box.style.removeProperty("transition");
        box.style.removeProperty("transform");
        box.style.removeProperty("opacity");
        box.style.removeProperty("visibility");
        box.style.removeProperty("pointer-events");
        box.setAttribute("aria-label", CANDO_PROMPT);
      }
      if (typedNode) typedNode.textContent = CANDO_PROMPT;
      promptText?.classList.remove("is-typing");
      send?.classList.remove("is-clicked");
      lastCount = CANDO_PROMPT.length;
      lastTyping = false;
      lastClick = false;
      clearClarity(handoffDone);
    };

    const syncMode = () => {
      const scrub =
        !reduceQuery.matches && !narrowQuery.matches && Boolean(pin);
      section.classList.toggle("is-scrub", scrub);
      if (!scrub) resetUi();
    };

    const paint = () => {
      frame = 0;
      syncMode();

      if (
        reduceQuery.matches ||
        narrowQuery.matches ||
        !pin ||
        !sticky ||
        !box ||
        !section.classList.contains("is-scrub")
      ) {
        return;
      }

      const range = Math.max(1, pin.offsetHeight - sticky.offsetHeight);
      const progress = clamp01(-pin.getBoundingClientRect().top / range);

      const rise = easeOutCubic(segment(progress, 0.06, 0.22));
      const typeT = segment(progress, 0.2, 0.5);
      const exit = easeOutCubic(segment(progress, 0.5, 0.78));
      const diagram = easeOutCubic(segment(progress, 0.76, 0.96));
      const copyIn = easeOutCubic(segment(progress, 0.88, 1));

      section.classList.toggle("is-handoff", progress >= 0.54);

      const viewHeight = window.innerHeight || 800;
      const riseTravel = (1 - rise) * Math.min(viewHeight * 0.52, 440);
      const dropTravel = exit * Math.min(viewHeight * 0.75, 580);

      const fadeOut = easeOutCubic(segment(progress, 0.56, 0.78));
      const entering = segment(progress, 0, 0.56);
      const promptOpacity =
        entering >= 1
          ? Math.max(0, 1 - fadeOut)
          : Math.max(0, Math.min(1, rise));
      const promptVisible = promptOpacity > 0.05 && progress >= 0.08;

      box.style.transition = "none";
      box.style.transform = `translate3d(0, ${(riseTravel + dropTravel).toFixed(2)}px, 0)`;
      box.style.opacity = promptOpacity.toFixed(3);
      box.style.visibility = promptVisible ? "visible" : "hidden";
      box.style.pointerEvents = promptVisible ? "auto" : "none";

      const count = Math.min(
        CANDO_PROMPT.length,
        Math.floor(typeT * CANDO_PROMPT.length + (typeT > 0 ? 1 : 0)),
      );
      if (count !== lastCount) {
        lastCount = count;
        if (typedNode) typedNode.textContent = CANDO_PROMPT.slice(0, count);
        if (count >= CANDO_PROMPT.length * 0.95) {
          box.setAttribute("aria-label", CANDO_PROMPT);
        } else {
          box.removeAttribute("aria-label");
        }
      }

      const typing = typeT > 0.02 && typeT < 0.98 && count < CANDO_PROMPT.length;
      if (typing !== lastTyping) {
        lastTyping = typing;
        promptText?.classList.toggle("is-typing", typing);
      }

      const sendPulse = typeT >= 0.98 && progress > 0.5 && progress < 0.58;
      if (sendPulse !== lastClick) {
        lastClick = sendPulse;
        send?.classList.toggle("is-clicked", sendPulse);
      }

      if (title) {
        const titleFade = easeOutCubic(segment(progress, 0.68, 0.84));
        title.style.opacity = (1 - titleFade).toFixed(3);
        title.style.transform = `translateY(${(titleFade * -20).toFixed(2)}px)`;
      }

      if (clarity) {
        const clarityShow = diagram > 0.04;
        clarity.style.opacity = clarityShow ? "1" : "0";
        clarity.style.visibility = clarityShow ? "visible" : "hidden";
        clarity.style.pointerEvents = clarityShow ? "auto" : "none";
      }

      if (clarityVisual) {
        const shotOpacity = diagram;
        const shotY = (1 - diagram) * 56;
        const shotScale = 0.94 + diagram * 0.06;
        clarityVisual.style.opacity = shotOpacity.toFixed(3);
        clarityVisual.style.transform = `translateY(${shotY.toFixed(2)}px) scale(${shotScale.toFixed(4)})`;
        clarityVisual.style.filter =
          diagram > 0.02
            ? `drop-shadow(0 ${(4 + diagram * 8).toFixed(1)}px ${(12 + diagram * 10).toFixed(1)}px rgba(0, 0, 0, ${(0.04 + diagram * 0.08).toFixed(3)}))`
            : "";
        clarityVisual.classList.toggle("is-handoff-revealed", diagram > 0.12);
        if (diagram > 0.9) clarityVisual.classList.add("is-revealed");
      }

      if (clarityCopy) {
        const copyOpacity = copyIn;
        const copyY = (1 - copyIn) * 28;
        clarityCopy.style.opacity = copyOpacity.toFixed(3);
        clarityCopy.style.transform = `translateY(${copyY.toFixed(2)}px)`;
        clarityCopy.classList.toggle("is-handoff-revealed", copyIn > 0.1);
        if (copyIn > 0.92) clarityCopy.classList.add("is-revealed");
      }

      if (progress >= 0.97) handoffDone = true;
    };

    const queue = () => {
      if (frame) return;
      frame = requestAnimationFrame(paint);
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
      if (frame) cancelAnimationFrame(frame);
      handoffDone = false;
      resetUi();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="landing-cando"
      id="cando"
      aria-labelledby="landing-cando-title"
    >
      <div className="landing-cando-pin">
        <div className="landing-cando-sticky">
          <h2 id="landing-cando-title" className="landing-cando-title">
            <span className="landing-cando-line">
              <span className="landing-cando-accent">And,</span>{" "}
              <span className="landing-cando-text">What can you actually do</span>
            </span>
            <span className="landing-cando-line">
              <span className="landing-cando-text">with</span>
              <span className="landing-cando-slot">
                <span className="landing-cando-mark">
                  <span className="landing-cando-ring" aria-hidden />
                  <span className="landing-cando-mark-label">?</span>
                </span>
              </span>
              <span className="landing-cando-text">drawsy?</span>
            </span>
          </h2>

          <CanDoPrompt />
        </div>
      </div>
    </section>
  );
}