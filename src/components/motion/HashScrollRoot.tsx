"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getSmoothScroller, NAV_OFFSET } from "@/components/motion/SmoothScroll";

/**
 * After sticky sections (audience runway) measure height, re-scroll to the
 * hash target so `/#connectors` etc. don’t stop inside the card rail.
 */
export function HashScrollRoot() {
  const pathname = usePathname();

  useEffect(() => {
    let timers: number[] = [];

    const clearTimers = () => {
      for (const id of timers) window.clearTimeout(id);
      timers = [];
    };

    const introBlocking = () => {
      const root = document.documentElement;
      return (
        root.classList.contains("is-site-intro") ||
        root.classList.contains("is-site-intro-exit")
      );
    };

    const scrollToHash = () => {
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

      const lenis = getSmoothScroller();

      const go = () => {
        if (lenis) {
          lenis.scrollTo(el, { offset: NAV_OFFSET, immediate: true });
        } else {
          el.scrollIntoView({ behavior: "auto", block: "start" });
        }
      };

      go();
      requestAnimationFrame(() => {
        requestAnimationFrame(go);
      });

      // Audience runway / sticky nav finish measuring after first paint.
      for (const ms of [80, 200, 450, 900]) {
        timers.push(window.setTimeout(go, ms));
      }
    };

    clearTimers();
    scrollToHash();

    const onHashChange = () => {
      clearTimers();
      scrollToHash();
    };

    const onIntroDone = () => {
      clearTimers();
      scrollToHash();
    };

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("load", scrollToHash, { once: true });
    window.addEventListener("site-intro-done", onIntroDone);

    return () => {
      clearTimers();
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("site-intro-done", onIntroDone);
    };
  }, [pathname]);

  return null;
}