"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

/** Work With the AI You Love — Codex and Claude Code into Companion, then Live Preview. */
export function LoveSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrowQuery = window.matchMedia("(max-width: 1100px)");
    const artboard = section.querySelector<HTMLElement>(".landing-love-artboard");

    let frame = 0;

    const clearInline = () => {
      section.classList.remove("is-bend");
      artboard?.style.removeProperty("--love-bend");
    };

    const paint = () => {
      frame = 0;
      if (reduceQuery.matches || narrowQuery.matches || !artboard) {
        clearInline();
        return;
      }

      section.classList.add("is-bend");
      const viewHeight = window.innerHeight || 1;
      const top = section.getBoundingClientRect().top;
      const settled = clamp01(1 - top / viewHeight);
      const bend = (1 - settled * settled) * 28;
      artboard.style.setProperty("--love-bend", `${bend.toFixed(2)}deg`);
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
      className="landing-love"
      id="love"
      aria-labelledby="landing-love-title"
    >
      <div className="landing-love-viewport">
        <div className="landing-love-artboard">
          <h2 id="landing-love-title" className="landing-love-title">
            Work With the{" "}
            <span className="landing-love-title-word">AI You Love</span>.
          </h2>
          <p className="landing-love-lead">
            Connect your preferred AI models, run local models, and build with
            the intelligence you trust, all while staying in control.
          </p>

          <article className="landing-love-card is-codex">
            <h3 className="landing-love-card-title">Codex</h3>
            <svg
              className="landing-love-mark"
              width="64"
              height="64"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden
            >
              <path
                d="M24.5467 23.088V17.0613C24.5467 16.5547 24.7387 16.1733 25.1813 15.92L37.296 8.944C38.9467 7.992 40.912 7.54933 42.9413 7.54933C50.552 7.54933 55.3733 13.448 55.3733 19.7253C55.3733 20.1707 55.3733 20.6773 55.3093 21.184L42.7493 13.8267C42.4079 13.6105 42.0121 13.4957 41.608 13.4957C41.2039 13.4957 40.8081 13.6105 40.4667 13.8267L24.5467 23.088ZM52.8373 46.5547V32.16C52.8373 31.272 52.456 30.64 51.6933 30.1947L35.7733 20.9333L40.9733 17.952C41.1614 17.827 41.3822 17.7603 41.608 17.7603C41.8338 17.7603 42.0546 17.827 42.2427 17.952L54.3573 24.9307C57.848 26.9573 60.1947 31.272 60.1947 35.4587C60.1947 40.28 57.3413 44.72 52.8347 46.56L52.8373 46.5547ZM20.8053 33.8747L15.6053 30.8293C15.4001 30.7211 15.2307 30.5556 15.1176 30.3531C15.0045 30.1505 14.9525 29.9195 14.968 29.688V15.7307C14.968 8.944 20.168 3.80533 27.2107 3.80533C29.8773 3.80533 32.3493 4.69333 34.4427 6.28L21.9467 13.512C21.1867 13.9547 20.8053 14.5893 20.8053 15.4773V33.8747ZM32 40.3413L24.5467 36.1547V27.2747L32 23.088L39.4533 27.2747V36.1547L32 40.3413ZM36.7893 59.6213C34.1227 59.6213 31.6507 58.736 29.5573 57.1493L42.0533 49.9173C42.8133 49.4747 43.1947 48.84 43.1947 47.952V29.5573L48.4587 32.6027C48.904 32.856 49.0933 33.2373 49.0933 33.744V47.6987C49.0933 54.4853 43.8293 59.6213 36.7893 59.6213ZM21.7573 45.48L9.64 38.5013C6.152 36.472 3.80533 32.16 3.80533 27.9733C3.79639 25.5943 4.49796 23.2668 5.82014 21.289C7.14232 19.3112 9.0249 17.7732 11.2267 16.872V31.3333C11.2267 32.2213 11.608 32.856 12.368 33.3013L28.2267 42.4987L23.0267 45.48C22.8386 45.605 22.6178 45.6717 22.392 45.6717C22.1662 45.6717 21.9454 45.605 21.7573 45.48ZM21.0587 55.88C13.8907 55.88 8.62667 50.4907 8.62667 43.8293C8.62667 43.3227 8.69067 42.816 8.752 42.3093L21.248 49.536C21.5883 49.7553 21.9845 49.872 22.3893 49.872C22.7942 49.872 23.1904 49.7553 23.5307 49.536L39.4507 40.3413V46.368C39.4507 46.8747 39.264 47.256 38.8187 47.5093L26.704 54.4853C25.0533 55.4373 23.088 55.88 21.0587 55.88ZM36.7893 63.4267C40.4438 63.4255 43.9857 62.1628 46.8169 59.852C49.648 57.5413 51.5947 54.3241 52.328 50.744C59.432 48.904 64 42.24 64 35.456C64 31.016 62.0987 26.704 58.672 23.5947C58.9893 22.2613 59.1787 20.9307 59.1787 19.6C59.1787 10.5307 51.8213 3.74133 43.3227 3.74133C41.617 3.73365 39.9222 4.01311 38.3093 4.568C35.3496 1.65394 31.3668 0.014282 27.2133 0C23.5585 0.00133446 20.0163 1.26436 17.1851 3.57565C14.3539 5.88694 12.4075 9.10475 11.6747 12.6853C4.568 14.5253 0 21.1867 0 27.9733C0 32.416 1.90133 36.728 5.328 39.8347C5.01067 41.168 4.82133 42.5013 4.82133 43.832C4.82133 52.9013 12.1787 59.688 20.6773 59.688C22.3893 59.688 24.0373 59.4347 25.6907 58.864C28.651 61.7787 32.6349 63.4184 36.7893 63.432V63.4267Z"
                fillRule="evenodd"
                clipRule="evenodd"
                fill="#ffffff"
              />
            </svg>
          </article>

          <article className="landing-love-card is-claude">
            <h3 className="landing-love-card-title">Claude Code</h3>
            <Image
              src="/claude.svg"
              alt=""
              width={64}
              height={64}
              className="landing-love-mark"
              aria-hidden
            />
          </article>

          <article className="landing-love-card is-companion">
            <h3 className="landing-love-card-title">Companion</h3>
            <Image
              src="/cat-companion.png"
              alt=""
              width={681}
              height={681}
              className="landing-love-companion-shot"
            />
          </article>

          <svg
            className="landing-love-wires"
            viewBox="0 0 498 380"
            fill="none"
            aria-hidden
          >
            <defs>
              <linearGradient
                id="love-line"
                x1="0"
                y1="0"
                x2="0"
                y2="380"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#494949" />
                <stop offset="51.92%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#939393" />
              </linearGradient>
            </defs>
            <path d="M0 0 H110 L236 190 H498" />
            <path d="M0 380 H110 L236 190" />
          </svg>
          <span className="landing-love-drop" aria-hidden />

          <article className="landing-love-preview">
            <div className="landing-love-preview-label">
              <Image
                src="/ai-art.png"
                alt=""
                width={24}
                height={24}
                className="landing-love-preview-icon"
                aria-hidden
              />
              <span className="landing-love-preview-label-text">Live Preview</span>
            </div>
            <Image
              src="/preview_drawsy.png"
              alt="Drawsy canvas live preview"
              width={2828}
              height={1684}
              className="landing-love-preview-shot"
              sizes="(max-width: 1100px) 100vw, 1019px"
            />
          </article>
        </div>
      </div>
    </section>
  );
}
