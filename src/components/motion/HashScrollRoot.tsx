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
    let correction: number | undefined;

    const clearCorrection = () => {
      window.clearTimeout(correction);
      correction = undefined;
    };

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

      const go = () => {
        const lenis = getSmoothScroller();
        if (lenis) {
          lenis.scrollTo(el, { immediate: true });
        } else {
          el.scrollIntoView({ behavior: "auto", block: "start" });
        }
      };

      go();
      // Give sticky sections one chance to finish measuring after navigation.
      correction = window.setTimeout(go, 150);
    };

    scrollToHash();

    window.addEventListener("hashchange", scrollToHash);
    window.addEventListener("load", scrollToHash, { once: true });
    window.addEventListener("site-intro-done", scrollToHash);
    window.addEventListener("wheel", clearCorrection, { passive: true });
    window.addEventListener("touchstart", clearCorrection, { passive: true });
    window.addEventListener("keydown", clearCorrection);

    return () => {
      clearCorrection();
      window.removeEventListener("hashchange", scrollToHash);
      window.removeEventListener("load", scrollToHash);
      window.removeEventListener("site-intro-done", scrollToHash);
      window.removeEventListener("wheel", clearCorrection);
      window.removeEventListener("touchstart", clearCorrection);
      window.removeEventListener("keydown", clearCorrection);
    };
  }, [pathname]);

  return null;
}
