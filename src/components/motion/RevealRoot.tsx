"use client";

import { useEffect } from "react";

const SELECTOR = "[data-reveal]:not(.is-revealed)";

/**
 * Site-wide scroll reveal. Mount once in the root layout.
 * Hash / deep links skip entrance motion and keep observing late-mounted nodes
 * (otherwise opacity:0 can stick forever after `html.js`).
 */
export function RevealRoot() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");

    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                reveal(entry.target);
              }
            },
            { rootMargin: "0px 0px -8% 0px" },
          );

    function reveal(el: Element) {
      el.classList.add("is-revealed");
      observer?.unobserve(el);
    }

    const register = (el: Element) => {
      if (!observer || motion.matches || window.location.hash) {
        reveal(el);
      } else {
        observer.observe(el);
      }
    };

    const registerPending = () => {
      document.querySelectorAll(SELECTOR).forEach(register);
    };

    const changes = new MutationObserver((records) => {
      for (const { addedNodes, removedNodes } of records) {
        for (const node of addedNodes) {
          if (!(node instanceof Element) || !node.isConnected) continue;
          if (node.matches(SELECTOR)) register(node);
          node.querySelectorAll(SELECTOR).forEach(register);
        }
        for (const node of removedNodes) {
          if (!observer || !(node instanceof Element) || node.isConnected) continue;
          if (node.matches(SELECTOR)) observer.unobserve(node);
          node.querySelectorAll(SELECTOR).forEach((el) => observer.unobserve(el));
        }
      }
    });
    changes.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("hashchange", registerPending);
    motion.addEventListener("change", registerPending);
    registerPending();

    return () => {
      window.removeEventListener("hashchange", registerPending);
      motion.removeEventListener("change", registerPending);
      changes.disconnect();
      observer?.disconnect();
    };
  }, []);

  return null;
}
