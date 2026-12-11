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

function smoothStep(t: number) {
  return t * t * (3 - 2 * t);
}

function easeInCubic(t: number) {
  return t ** 3;
}

/** “And, What can you actually do with drawsy?” → handoff to Create Diagrams. */
export function CanDoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const phone = window.matchMedia("(max-width: 767px)");
    const pin = section.querySelector<HTMLElement>(".landing-cando-pin");
    const sticky = section.querySelector<HTMLElement>(".landing-cando-sticky");
    const title = section.querySelector<HTMLElement>(".landing-cando-title");
    const slot = section.querySelector<HTMLElement>(".landing-cando-slot");
    const markLabel = section.querySelector<HTMLElement>(
      ".landing-cando-mark-label",
    );
    const promptStage = section.querySelector<HTMLElement>(
      ".landing-cando-prompt-stage",
    );
    const box = section.querySelector<HTMLElement>(".landing-cando-prompt");

    if (!pin || !sticky || !slot || !promptStage || !box) return;

    let frame = 0;
    let pinTop = 0;
    let sourceWidth = 0;
    let sourceHeight = 0;
    let lastProgress = -1;
    let lastClick = false;
    let lastCount = -1;
    let lastTyping = false;

    const typedNode = section.querySelector<HTMLElement>(".landing-cando-prompt-typed");
    const promptText = section.querySelector<HTMLElement>(".landing-cando-prompt-text");
    const send = section.querySelector<HTMLElement>(".landing-cando-send");
    // Let the filled card fade while the sticky section starts moving away.
    const exitAt = 1.2;

    const resetUi = () => {
      lastProgress = -1;
      section.classList.remove("is-scrub", "is-prompt-detached");
      title?.style.removeProperty("opacity");
      title?.style.removeProperty("transform");
      slot.style.removeProperty("--cando-slot-collapse");
      markLabel?.classList.remove("is-jiggling");
      if (box) {
        box.style.removeProperty("transform");
        box.style.removeProperty("left");
        box.style.removeProperty("top");
        box.style.removeProperty("width");
        box.style.removeProperty("height");
        box.style.removeProperty("opacity");
        box.style.removeProperty("visibility");
        box.style.removeProperty("pointer-events");
        box.style.removeProperty("--landing-cando-prompt-content-opacity");
        box.style.removeProperty("--landing-cando-origin-opacity");
        box.setAttribute("aria-label", CANDO_PROMPT);
      }
      if (typedNode) typedNode.textContent = CANDO_PROMPT;
      promptText?.classList.remove("is-typing");
      send?.classList.remove("is-clicked");
      lastCount = CANDO_PROMPT.length;
      lastTyping = false;
      lastClick = false;
    };

    const syncMode = () => {
      // A pinned typing sequence needs room for the complete prompt and
      // heading below the navigation, including in landscape orientation.
      const scrub = !reduceQuery.matches && window.innerHeight >= 540;
      section.classList.toggle("is-scrub", scrub);
      if (scrub) {
        slot.style.removeProperty("--cando-slot-collapse");
        sourceWidth = slot.offsetWidth;
        sourceHeight = slot.offsetHeight;
        pinTop = Number.parseFloat(getComputedStyle(sticky).top) || 0;
      } else {
        resetUi();
      }
    };

    const paint = () => {
      frame = 0;

      if (!section.classList.contains("is-scrub")) return;

      const range = Math.max(1, pin.offsetHeight - sticky.offsetHeight);
      const progress = Math.min(exitAt, Math.max(0, (pinTop - pin.getBoundingClientRect().top) / range));
      if (progress === lastProgress) return;
      const titleFade = easeOutCubic(segment(progress, 0.86, 0.96));
      if (title && titleFade !== easeOutCubic(segment(lastProgress, 0.86, 0.96))) {
        title.style.opacity = (1 - titleFade).toFixed(3);
        title.style.transform = titleFade > 0 ? `translateY(${(-20 * titleFade).toFixed(2)}px)` : "";
      }
      lastProgress = progress;

      const detached = progress >= 0.06;
      // Ease into the motion so a short swipe doesn't fling the tile down.
      const move = phone.matches ? smoothStep : easeOutCubic;
      const relocation = move(segment(progress, 0.06, 0.27));
      const expand = move(segment(progress, 0.17, 0.4));
      const typeT = segment(progress, 0.38, 0.72);
      const exit = segment(progress, 0.83, exitAt);

      const viewHeight = window.innerHeight || 800;
      const dropTravel = easeOutCubic(exit) * Math.min(viewHeight * 0.12, 88);

      // Keep one prompt surface in a stable stage below the heading. Its
      // first frame is the question tile, so the same border visibly grows
      // out of the tile instead of a second card appearing underneath.
      const collapse = easeOutCubic(segment(progress, 0.28, 0.42));
      // Restore the slot before measuring a jump back from the collapsed state.
      if (relocation < 1) slot.style.removeProperty("--cando-slot-collapse");
      const stageRect = promptStage.getBoundingClientRect();
      const promptWidth = sourceWidth + (stageRect.width - sourceWidth) * expand;
      const promptHeight = sourceHeight + (stageRect.height - sourceHeight) * expand;
      let promptCenter = stageRect.width / 2;
      let promptTop = 0;
      if (relocation < 1) {
        const source = slot.getBoundingClientRect();
        const sourceCenter = source.left + source.width / 2 - stageRect.left;
        promptCenter += (sourceCenter - promptCenter) * (1 - relocation);
        promptTop = (source.top - stageRect.top) * (1 - relocation);
      }
      const promptLeft = promptCenter - promptWidth / 2;
      const promptOpacity = detached ? 1 - easeInCubic(exit) : 0;
      const promptVisible = promptOpacity > 0;
      const contentOpacity = easeOutCubic(segment(progress, 0.38, 0.47));
      const originOpacity = 1 - easeOutCubic(segment(progress, 0.26, 0.4));

      section.classList.toggle("is-prompt-detached", detached);
      if (relocation === 1) {
        slot.style.setProperty("--cando-slot-collapse", collapse.toFixed(4));
      }
      box.style.left = `${promptLeft.toFixed(2)}px`;
      box.style.top = `${promptTop.toFixed(2)}px`;
      box.style.width = `${promptWidth.toFixed(2)}px`;
      box.style.height = `${promptHeight.toFixed(2)}px`;
      box.style.transform = `translateY(${dropTravel.toFixed(2)}px)`;
      box.style.opacity = promptOpacity.toFixed(3);
      box.style.visibility = promptVisible ? "visible" : "hidden";
      box.style.pointerEvents = promptVisible ? "auto" : "none";
      box.style.setProperty(
        "--landing-cando-prompt-content-opacity",
        contentOpacity.toFixed(3),
      );
      box.style.setProperty("--landing-cando-origin-opacity", originOpacity.toFixed(3));
      markLabel?.classList.toggle(
        "is-jiggling",
        progress >= 0.01 && progress < 0.06,
      );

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

      const sendPulse = progress >= 0.75 && progress < 0.79;
      if (sendPulse !== lastClick) {
        lastClick = sendPulse;
        send?.classList.toggle("is-clicked", sendPulse);
      }
    };

    const queue = () => {
      if (frame) return;
      frame = requestAnimationFrame(paint);
    };

    const refresh = () => {
      if (frame) cancelAnimationFrame(frame);
      lastProgress = -1;
      syncMode();
      paint();
    };

    syncMode();
    paint();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", refresh);
    reduceQuery.addEventListener("change", refresh);

    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", refresh);
      reduceQuery.removeEventListener("change", refresh);
      if (frame) cancelAnimationFrame(frame);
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
              <span className="landing-cando-text">What can you actually</span>
            </span>
            <span className="landing-cando-line">
              <span className="landing-cando-text">do with</span>
              <span className="landing-cando-slot" aria-hidden="true">
                <span className="landing-cando-mark">
                  <span className="landing-cando-mark-label">?</span>
                </span>
              </span>
              {" "}
              <span className="landing-cando-text">drawsy?</span>
            </span>
          </h2>

          <div className="landing-cando-prompt-stage">
            <CanDoPrompt />
          </div>
        </div>
      </div>
    </section>
  );
}
