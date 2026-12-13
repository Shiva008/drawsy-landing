"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { companionHelp } from "@/lib/companion/content";

/**
 * "New Here? Check this before you install" (Figma Frame 162 / 64 / 178 / 179):
 * the mascot with a Summary card overlapping its top-left and a Benefits card
 * overlapping its bottom-right, then the FAQ list.
 */
export function CompanionHelpSection() {
  // Pop the two cards in (one after the other) the first time the stage is well on screen.
  const stageRef = useRef<HTMLDivElement>(null);
  const [popped, setPopped] = useState(false);
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      setPopped(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPopped(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="nh-section" id="help" aria-labelledby="companion-help-title">
      <div className="nh">
        <header className="nh-head" data-reveal>
          <h2 id="companion-help-title" className="nh-title">
            <span className="nh-title-accent">{companionHelp.titleAccent}</span>{" "}
            {companionHelp.title}
          </h2>
          <p className="nh-sub">{companionHelp.subtitle}</p>
        </header>

        <div ref={stageRef} className={`nh-stage${popped ? " is-popped" : ""}`}>
          <div className="nh-art">
            {/* Trace the original 1024px square, including the full tabletop. */}
            <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
              <defs>
                <clipPath id="companion-desk" clipPathUnits="objectBoundingBox">
                  <path transform="scale(0.0009765625)" d="
                    M0 850 L50 844
                    C10 643 69 468 167 342
                    Q166 301 198 263 Q211 228 263 184
                    C313 25 514 -13 563 182
                    Q579 185 586 207 Q605 209 619 223
                    C675 161 756 227 749 296
                    C748 342 708 387 660 384
                    C696 466 679 562 649 630
                    L663 641 L687 562 Q691 548 704 546
                    L1024 527 L1024 566 L968 765 L1024 759
                    V1024 H0 Z" />
                </clipPath>
              </defs>
            </svg>
            <Image
              src="/companion/companion-teddy.webp"
              alt="Drawsy AI mascot in a knit hat, typing on a laptop"
              width={1024}
              height={1024}
              sizes="(max-width: 820px) 92vw, 670px"
              className="nh-art-img"
            />
          </div>

          <article className="nh-card nh-card--summary">
            <h3 className="nh-card-title">{companionHelp.summaryTitle}</h3>
            <p className="nh-card-text">{companionHelp.valueLead}</p>
          </article>

          <article className="nh-card nh-card--benefits">
            <h3 className="nh-card-title">{companionHelp.benefitsTitle}</h3>
            <ul className="nh-card-list">
              {companionHelp.valuePoints.map((point, i) => (
                <li
                  key={point}
                  className="nh-card-text"
                  style={{ ["--i" as string]: i + 1 }}
                >
                  {point}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <CompanionFaq />
      </div>
    </section>
  );
}

/**
 * Figma Frame 190: "Frequently Asked Questions". One answer open at a time; the answer opens as
 * an orange chat bubble. Heights animate with a grid-rows transition (no measuring in JS), the
 * bubble pops on a soft spring, and the plus turns into a cross.
 */
function CompanionFaq() {
  const [open, setOpen] = useState<number | null>(1);
  return (
    <div className="faq" aria-labelledby="companion-faq-title">
      <h2 id="companion-faq-title" className="faq-title" data-reveal>
        {companionHelp.faqTitle}{" "}
        <span className="faq-title-accent">{companionHelp.faqTitleAccent}</span>
      </h2>
      <ul className="faq-list">
        {companionHelp.items.map((item, i) => {
          const isOpen = open === i;
          const id = `companion-faq-${i}`;
          return (
            <li key={item.question} className={`faq-item${isOpen ? " is-open" : ""}`}>
              <h3 className="faq-q-wrap">
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span>{item.question}</span>
                  <svg className="faq-icon" viewBox="0 0 20 20" aria-hidden>
                    <path d="M10 3.3v13.4M3.3 10h13.4" />
                  </svg>
                </button>
              </h3>
              <div className="faq-a" id={id} role="region">
                <div className="faq-a-clip">
                  <p className="faq-bubble">
                    {item.answer}
                    {"links" in item && item.links?.length ? (
                      <>
                        {" "}
                        <a href={item.links[0].href} tabIndex={isOpen ? undefined : -1}>
                          {item.links[0].label}
                        </a>
                        .
                      </>
                    ) : null}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
