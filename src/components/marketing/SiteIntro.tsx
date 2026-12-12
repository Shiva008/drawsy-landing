"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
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
    const logo = overlay.querySelector("img");
    if (!logo) return;
    let timer: number;
    let finished = false;

    const finish = () => stop(true);
    const stop = (notify: boolean) => {
      if (finished) return;
      finished = true;
      window.clearTimeout(timer);
      logo.removeEventListener("load", onLoad);
      logo.removeEventListener("error", finish);
      overlay.removeAttribute("data-playing");
      if (notify) overlay.removeAttribute("data-pending");
      root.classList.remove("is-site-intro");
      scroller?.start();
      motion.removeEventListener("change", onMotionChange);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", finish);
      window.removeEventListener("pointerdown", finish);
      document.removeEventListener("focusin", finish);
      if (notify) window.dispatchEvent(new Event("site-intro-done"));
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
    window.addEventListener("wheel", finish, { passive: true });
    window.addEventListener("pointerdown", finish);
    document.addEventListener("focusin", finish);

    function onLoad() {
      if (!overlay || !logo || finished) return;
      window.clearTimeout(timer);
      overlay.setAttribute("data-playing", "");
      // The server-rendered SVG may already have started before hydration.
      const resource = performance.getEntriesByName(logo.currentSrc, "resource")[0];
      const elapsed = resource ? performance.now() - resource.startTime - resource.duration : 0;
      timer = window.setTimeout(finish, Math.max(0, PLAYBACK_MS - elapsed));
    }
    if (logo.complete) {
      if (logo.naturalWidth) onLoad();
      else finish();
    } else {
      timer = window.setTimeout(finish, LOAD_TIMEOUT_MS);
      logo.addEventListener("load", onLoad);
      logo.addEventListener("error", finish);
    }

    // Strict Mode replays effects with the overlay still mounted. Keep the
    // intro pending so that replay cannot start the hero prematurely.
    return () => stop(!overlay.isConnected);
  }, []);

  return (
    <>
      <noscript><style>{`.site-intro { display: none !important; } html, body { overflow: auto !important; }`}</style></noscript>
      <div ref={overlayRef} className="site-intro" data-pending="" aria-hidden="true">
        <Image src={SPLASH_SRC} alt="" width={1085} height={1085} unoptimized loading="eager" />
      </div>
    </>
  );
}
