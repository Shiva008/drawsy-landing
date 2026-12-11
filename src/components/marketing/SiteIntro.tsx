"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getSmoothScroller } from "@/components/motion/SmoothScroll";

const SPLASH_SRC = "/assets/logo-intro-liquid-v2.svg";
const LOAD_TIMEOUT_MS = 2000;
// The SVG starts its final reveal at 2.78s and runs it for 0.72s.
const PLAYBACK_MS = 3500;

export function SiteIntro() {
  const pathname = usePathname();
  // The root layout survives client navigation. Only a new document can
  // initialize the intro again, and leaving home ends it immediately.
  const [eligible, setEligible] = useState(pathname === "/");
  if (eligible && pathname !== "/") setEligible(false);
  return eligible && pathname === "/" ? <IntroOverlay /> : null;
}

function IntroOverlay() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const root = document.documentElement;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
      overlay.removeAttribute("data-pending");
      if (root.classList.contains("is-site-intro")) {
        root.classList.remove("is-site-intro");
        window.dispatchEvent(new Event("site-intro-done"));
      }
      return;
    }

    const scroller = getSmoothScroller();
    const logo = new window.Image();
    logo.alt = "";
    let timer: number;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(timer);
      logo.onload = null;
      logo.onerror = null;
      logo.remove();
      overlay.removeAttribute("data-playing");
      overlay.removeAttribute("data-pending");
      root.classList.remove("is-site-intro");
      scroller?.start();
      motion.removeEventListener("change", onMotionChange);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", finish);
      window.dispatchEvent(new Event("site-intro-done"));
    };

    const onMotionChange = () => {
      if (motion.matches) finish();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };

    root.classList.add("is-site-intro");
    scroller?.stop();
    motion.addEventListener("change", onMotionChange);
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", finish);

    timer = window.setTimeout(finish, LOAD_TIMEOUT_MS);
    logo.onload = () => {
      window.clearTimeout(timer);
      overlay.setAttribute("data-playing", "");
      timer = window.setTimeout(finish, PLAYBACK_MS);
    };
    logo.onerror = finish;
    overlay.append(logo);
    logo.src = SPLASH_SRC;

    return finish;
  }, []);

  return (
    <>
      <link rel="preload" as="image" href={SPLASH_SRC} media="(prefers-reduced-motion: no-preference)" />
      <noscript><style>{`.site-intro { display: none !important; } html, body { overflow: auto !important; }`}</style></noscript>
      <div ref={overlayRef} className="site-intro" data-pending="" aria-hidden="true" />
    </>
  );
}
