"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { getSmoothScroller } from "@/components/motion/SmoothScroll";
import {
  companionAfterInstallSteps,
  companionConnect,
} from "@/lib/companion/content";

/**
 * Desktop-43 Frame 191: orange "Use Drawsy AI with Companion" stepper.
 * Desktop: the section pins and scrolling moves through the steps (the ring shows progress
 * within a step); clicking a dot scrolls to that step. When nobody scrolls, the steps run
 * on their own every few seconds, also with the cursor over them (phones: always, no pin).
 */

const STEP_MS = 5000;
/**
 * Scroll timeline of the pinned section (Figma "Companion setup animation"): the first 80% walks
 * the five steps; crossing it plays the completion hand-off once (preview docks left, actions
 * slide in) as a CSS transition, then the final frame holds. Crossing back reverses it.
 * A triggered transition instead of scrubbing per scroll frame keeps it on the compositor-friendly
 * path: scrubbing re-laid-out the big preview box on every frame and stuttered.
 */
const STEPS_END = 0.8;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const WIDE_QUERY = "(min-width: 961px)";
const steps = companionAfterInstallSteps;

function StepDescription({ index }: { index: number }) {
  const item = steps[index];
  const links = "links" in item ? item.links : undefined;
  return (
    <>
      {item.description}
      {links?.length ? " " : null}
      {links?.map((link, i) => (
        <span key={link.href}>
          {i > 0 ? " · " : null}
          <a href={link.href} className="cs-link" target="_blank" rel="noopener noreferrer">
            {link.label}
          </a>
        </span>
      ))}
    </>
  );
}

/** After this long without scrolling, the steps start running on their own again. */
const IDLE_MS = 700;

export function CompanionAfterInstallSteps() {
  const [interactive, setInteractive] = useState(false);
  const [active, setActive] = useState(0);
  /** True while a dot click is scrolling the page, so that scroll does not fight the click. */
  const clickScroll = useRef(false);
  /** How far the current step's ring is filled (0..1), so auto-run can pick up from there. */
  const fillRef = useRef(0);
  const [resumeFrom, setResumeFrom] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(false);
  const [wide, setWide] = useState(false);
  const [pinned, setPinned] = useState(false);
  /** "scroll" while the visitor scrolls through the pinned section, "auto" otherwise. */
  const [driver, setDriver] = useState<"auto" | "scroll">("auto");
  /** True once the preview has docked and the completion actions are (mostly) in. */
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia(WIDE_QUERY);
    const tall = window.matchMedia("(min-height: 480px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const canPin = mq.matches && tall.matches && !motion.matches;
      setInteractive(true);
      setWide(mq.matches);
      setPinned(canPin);
      setReduced(motion.matches);
      if (!canPin) {
        setDone(false);
        setDriver("auto");
        setResumeFrom(0);
      }
    };
    sync();
    tall.addEventListener("change", sync);
    mq.addEventListener("change", sync);
    motion.addEventListener("change", sync);
    return () => {
      tall.removeEventListener("change", sync);
      mq.removeEventListener("change", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /** Scroll position through the section (0..1, clamped) and whether it is pinned on screen now. */
  const scrollState = useCallback(() => {
    const section = rootRef.current?.closest("section");
    if (!section) return null;
    const rect = section.getBoundingClientRect();
    const run = rect.height - window.innerHeight;
    if (run <= 0) return null;
    return {
      p: clamp01(-rect.top / run),
      onPin: rect.top <= 0 && rect.bottom >= window.innerHeight,
    };
  }, []);
  /** Scroll position inside the pinned section, 0..1, or null when it is not pinned on screen. */
  const progressOf = useCallback(() => {
    const st = scrollState();
    return st && st.onPin ? st.p : null;
  }, [scrollState]);

  // Desktop: scrolling drives the steps; going idle hands back to auto-run.
  useEffect(() => {
    if (!pinned) return;
    let raf = 0;
    let idle = 0;
    const update = () => {
      raf = 0;
      const st = scrollState();
      if (!st) return;
      const root = rootRef.current;
      setDone(st.p >= STEPS_END);
      if (clickScroll.current || !st.onPin) return;
      if (st.p >= STEPS_END) {
        // Past step 5: hold the last step complete; no auto-run while the final frame shows.
        window.clearTimeout(idle);
        setActive(steps.length - 1);
        setDriver("scroll");
        fillRef.current = 1;
        root?.style.setProperty("--cs-p", "1");
        return;
      }
      const t = (st.p / STEPS_END) * steps.length;
      const idx = Math.min(steps.length - 1, Math.floor(t));
      setActive(idx);
      setDriver("scroll");
      const fill = Math.min(1, t - idx);
      fillRef.current = fill;
      rootRef.current?.style.setProperty("--cs-p", String(fill));
      window.clearTimeout(idle);
      idle = window.setTimeout(() => {
        // Continue the ring from where scrolling left it instead of restarting at 0.
        setResumeFrom(fillRef.current);
        setDriver("auto");
      }, IDLE_MS);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("resize", onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(idle);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pinned, scrollState]);

  // Keep the active instructions still while a reader uses their links.
  const stopped = paused || focused || reduced || !inView || done;
  // The ring is the clock, including time already filled before a pause or scroll.
  const finishStep = () => {
    if (driver !== "auto" || stopped) return;
    const next = active + 1;
    setResumeFrom(0);
    const section = rootRef.current?.closest("section");
    if (pinned && section && progressOf() !== null) {
      // Move only within the sticky interval. The next wheel event must continue
      // from the visible step, even when the previous step finished on its own.
      const rect = section.getBoundingClientRect();
      const run = rect.height - window.innerHeight;
      const target = Math.ceil(window.scrollY + rect.top + run * STEPS_END * next / steps.length) + 1;
      const lenis = getSmoothScroller();
      if (lenis) lenis.scrollTo(target, { immediate: true });
      else window.scrollTo({ top: target, behavior: "instant" });
      if (next === steps.length) return;
    }
    setActive(next % steps.length);
  };

  const goTo = (i: number) => {
    // Show the step right away and restart its timer; then bring the scroll position along
    // quietly so the next scroll continues from here.
    setActive(i);
    setResumeFrom(0);
    setDriver("auto");
    const section = rootRef.current?.closest("section");
    if (!pinned || !section || progressOf() === null) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const run = section.offsetHeight - window.innerHeight;
    const target = top + run * STEPS_END * ((i + 0.5) / steps.length);
    clickScroll.current = true;
    const done = () => {
      clickScroll.current = false;
    };
    const lenis = getSmoothScroller();
    if (lenis) {
      lenis.scrollTo(target, { duration: 0.9, onComplete: done });
      window.setTimeout(done, 1400);
    } else {
      window.scrollTo({ top: target, behavior: "smooth" });
      window.setTimeout(done, 900);
    }
  };

  const item = steps[active];
  const scrolling = driver === "scroll";

  return (
    <div
      ref={rootRef}
      className={`cs${pinned ? " is-pinned" : ""}${scrolling ? " is-scrolling" : ""}${!scrolling && stopped ? " is-paused" : ""}${done ? " is-done" : ""}`}
    >
      <span className="cs-blob cs-blob--a" aria-hidden />
      <span className="cs-blob cs-blob--b" aria-hidden />
      <span className="cs-blob cs-blob--c" aria-hidden />
      <span className="cs-blob cs-blob--d" aria-hidden />
      {/* Frame 191 texture: fine grain particles (vector noise, sharp at any size). */}
      <span className="cs-grain" aria-hidden />

      <header className="cs-head" data-reveal>
        <h2 id="companion-connect-title" className="cs-title">
          {companionConnect.title}
        </h2>
        <p className="cs-sub">{companionConnect.subtitle}</p>
      </header>

      <div className="cs-body">
        {/* Frame 170: capsule rail, sizes straight from the Figma export. */}
        <div className="cs-rail" role="tablist" aria-label="Setup steps" aria-orientation={wide ? "vertical" : "horizontal"} inert={pinned && done}>
          <span
            className="cs-ring"
            aria-hidden
            style={{ ["--step" as string]: active }}
          >
            <span className="cs-ring-core" />
            <svg className="cs-dot-timer" viewBox="0 0 48 48">
              <circle
                key={scrolling ? "scroll" : `auto-${active}`}
                onAnimationEnd={finishStep}
                cx="24"
                cy="24"
                r="23"
                style={
                  scrolling
                    ? undefined
                    : {
                        animationDuration: `${STEP_MS}ms`,
                        // Start part-way when resuming after a scroll.
                        animationDelay: `${-resumeFrom * STEP_MS}ms`,
                      }
                }
              />
            </svg>
          </span>
          {steps.map((s, i) => (
            <button
              key={s.step}
              type="button"
              role="tab"
              tabIndex={i === active ? 0 : -1}
              onKeyDown={(event) => {
                const prev = wide ? "ArrowUp" : "ArrowLeft";
                const next = wide ? "ArrowDown" : "ArrowRight";
                const target = {
                  [prev]: (i + steps.length - 1) % steps.length,
                  [next]: (i + 1) % steps.length,
                  Home: 0,
                  End: steps.length - 1,
                }[event.key];
                if (target === undefined) return;
                event.preventDefault();
                goTo(target);
                rootRef.current?.querySelectorAll<HTMLButtonElement>(".cs-dot")[target]?.focus({ preventScroll: true });
              }}
              aria-selected={i === active}
              aria-controls="companion-step-panel"
              aria-label={`Step ${s.step}: ${s.name}`}
              className={`cs-dot${i === active ? " is-active" : ""}`}
              onClick={() => goTo(i)}
            >
              <span className="cs-dot-core" />
            </button>
          ))}
        </div>

        {/* All step texts share one spot and cross-fade, so nothing pops in or out. */}
        <div
          className="cs-text"
          id="companion-step-panel"
          role="tabpanel"
          aria-label={item.name}
          inert={pinned && done}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        >
          {steps.map((s, i) => (
            <div
              key={s.step}
              className={`cs-text-in${i === active ? " is-active" : i < active ? " is-before" : ""}`}
              aria-hidden={interactive && i !== active} inert={interactive && i !== active}
            >
              <p className="cs-step-num">
                Step {s.step} of {steps.length}
              </p>
              <h3 className="cs-step-title">{s.name}</h3>
              <p className="cs-step-desc">
                <StepDescription index={i} />
              </p>
            </div>
          ))}
        </div>

        {!pinned && !reduced && (
          <button className="cs-playback" type="button" onClick={() => setPaused(!paused)}>
            {paused ? "Resume steps" : "Pause steps"}
          </button>
        )}

        <div className="cs-media" aria-hidden data-step={item.step}>
          <div className="cs-illustration" key={item.step}>
            <Image src={item.icon} alt="" width={240} height={240} />
          </div>
        </div>

        {/* Completion frame: slides in from the right once the preview has docked left. */}
        <div className="cs-done" aria-hidden={pinned && !done}>
          <p className="cs-done-title">Done With all the steps</p>
          <a
            className="cs-done-btn cs-done-btn--primary"
            href={companionConnect.openDrawsyHref}
            tabIndex={pinned && !done ? -1 : undefined}
          >
            {companionConnect.openDrawsy}
          </a>
          <span className="cs-done-rule" aria-hidden />
          <p className="cs-done-title">Haven&rsquo;t Installed Companion?</p>
          <a
            className="cs-done-btn cs-done-btn--ghost"
            href="#download"
            tabIndex={pinned && !done ? -1 : undefined}
          >
            Install Companion
          </a>
        </div>
      </div>
    </div>
  );
}
