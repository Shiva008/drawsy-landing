"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getSmoothScroller } from "@/components/motion/SmoothScroll";

/**
 * After sticky sections (audience runway) measure height, re-scroll to the
 * hash target so `/#connectors` etc. don’t stop inside the card rail.
 */
export function HashScrollRoot() {
  const pathname = usePathname();

  useEffect(() => {
    let observer: ResizeObserver | undefined;
    let frame = 0;
    let deadline: number | undefined;

    const clearCorrection = () => {
      observer?.disconnect();
      observer = undefined;
      cancelAnimationFrame(frame);
      window.clearTimeout(deadline);
      window.removeEventListener("load", align);
    };

    // A route change can mount the scrolling page after the root effect.
    // Sync Lenis to the browser position and the new document height first.
    function align() {
      const el = document.getElementById(window.location.hash.slice(1));
      if (!el || introBlocking()) return;
      const lenis = getSmoothScroller();
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(el, { immediate: true });
      } else {
        el.scrollIntoView({ behavior: pathname === "/" ? "instant" : "auto", block: "start" });
      }
    }

    const introBlocking = () => {
      const root = document.documentElement;
      return root.classList.contains("is-site-intro");
    };

    const scrollToHash = () => {
      clearCorrection();
      // The opening overlay locks the page. Scrolling now lands under it,
      // so dismissing the intro reveals a section instead of the hero.
      if (introBlocking()) return;

      const id = window.location.hash.replace(/^#/, "");
      if (!id) return;

      document.querySelectorAll("[data-reveal]").forEach((el) => {
        el.classList.add("is-revealed");
      });

      const el = document.getElementById(id);
      if (!el) return;

      if (pathname !== "/") {
        align();
        return;
      }

      // Follow actual changes to the sticky sections above the destination.
      // Stop on user input so a late font/image load cannot pull them back.
      frame = requestAnimationFrame(align);
      observer = new ResizeObserver(() => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(align);
      });
      for (const section of document.querySelectorAll("main > *")) {
        observer.observe(section);
        if (section === el || section.contains(el)) break;
      }
      window.addEventListener("load", align, { once: true });
      deadline = window.setTimeout(clearCorrection, 2000);
    };

    scrollToHash();

    window.addEventListener("hashchange", scrollToHash);
    window.addEventListener("pointerdown", clearCorrection, { passive: true });
    window.addEventListener("site-intro-done", scrollToHash);
    window.addEventListener("wheel", clearCorrection, { passive: true });
    window.addEventListener("touchstart", clearCorrection, { passive: true });
    window.addEventListener("keydown", clearCorrection);

    return () => {
      clearCorrection();
      window.removeEventListener("hashchange", scrollToHash);
      window.removeEventListener("pointerdown", clearCorrection);
      window.removeEventListener("site-intro-done", scrollToHash);
      window.removeEventListener("wheel", clearCorrection);
      window.removeEventListener("touchstart", clearCorrection);
      window.removeEventListener("keydown", clearCorrection);
    };
  }, [pathname]);

  return null;
}
