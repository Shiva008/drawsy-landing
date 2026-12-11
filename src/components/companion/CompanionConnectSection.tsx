"use client";

import { useEffect, useRef } from "react";
import { CompanionAfterInstallSteps } from "@/components/companion/CompanionAfterInstallSteps";
import { companionAfterInstallSteps } from "@/lib/companion/content";

/** Post-install walkthrough — hero links here via `#after-install`. */
export function CompanionConnectSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function syncFromHash() {
      if (window.location.hash !== "#after-install") return;
      const el = sectionRef.current;
      if (!el) return;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      requestAnimationFrame(() => {
        el.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    }

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="cs-section"
      id="after-install"
      aria-labelledby="companion-connect-title"
      style={{ ["--cs-steps" as string]: companionAfterInstallSteps.length }}
    >
      <div className="cs-pin">
        <CompanionAfterInstallSteps />
      </div>
    </section>
  );
}
