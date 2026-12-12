"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/** Figma hero viewfinders with interactive depth-of-field focus pull. */
const SHOTS = [
  { id: "g9", className: "is-g9", label: "Diagram editor", src: "/create_digrams.png" },
  { id: "g12", className: "is-g12", label: "Canvas sketch", src: "/drawsy_sketch.png" },
  { id: "g7", className: "is-g7", label: "Generated workflow", src: "/watchit_all_together.png" },
  { id: "g11", className: "is-g11", label: "Connected context", src: "/drawsy_context.png" },
  { id: "g13", className: "is-g13", label: "Edited diagram", src: "/make_it_yours.png" },
  { id: "g8", className: "is-g8", label: "Shared canvas", src: "/colaboration.png" },
] as const;

type ShotId = (typeof SHOTS)[number]["id"];

const EDGES = ["left", "right", "top", "bottom"] as const;

export function HeroFloatingFrames() {
  const [focusedShot, setFocusedShot] = useState<ShotId | null>(null);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    if (interactive) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reduce ? 0 : 1400;
    const id = window.setTimeout(() => setInteractive(true), delay);
    return () => window.clearTimeout(id);
  }, [interactive]);

  useEffect(() => {
    if (!focusedShot) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFocusedShot(null);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest(".landing-hero-shot")) return;
      if (target.closest(".landing-hero-actions")) return;
      if (target.closest(".landing-hero")) {
        setFocusedShot(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [focusedShot]);

  const handleToggle = (id: ShotId) => {
    if (!interactive) setInteractive(true);
    setFocusedShot((prev) => (prev === id ? null : id));
  };

  const containerClasses = [
    "landing-hero-frames",
    interactive ? "is-interactive" : "",
    focusedShot ? "has-focus" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={containerClasses}
      role="group"
      aria-label="Hero preview frames"
    >
      {SHOTS.map((shot) => {
        const isFocused = focusedShot === shot.id;
        const isDefocused = focusedShot !== null && !isFocused;
        const shotClasses = [
          "landing-hero-shot",
          shot.className,
          isFocused ? "is-focused" : "",
          isDefocused ? "is-defocused" : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <button
            key={shot.id}
            type="button"
            className={shotClasses}
            aria-pressed={isFocused}
            aria-label={
              isFocused
                ? `${shot.label} (in focus — click to reset)`
                : `Focus ${shot.label}`
            }
            onClick={() => handleToggle(shot.id)}
            onAnimationEnd={(event) => {
              if (
                !interactive &&
                shot.id === "g8" &&
                event.animationName === "hero-shot-shell-in"
              ) {
                setInteractive(true);
              }
            }}
          >
            <span className="landing-hero-shot-photo" aria-hidden="true">
              <Image
                src={shot.src}
                alt={shot.label}
                fill
                loading={shot.id === "g9" ? "eager" : "lazy"}
                fetchPriority={shot.id === "g9" ? "high" : "auto"}
                sizes={shot.id === "g12" || shot.id === "g13" ? "(max-width: 1099px) min(30vw, 210px), 136px" : "(max-width: 1099px) min(30vw, 210px), 256px"}
              />
            </span>
            {EDGES.map((edge) => (
              <span
                key={edge}
                className={`landing-hero-shot-line is-${edge}`}
                aria-hidden="true"
              />
            ))}
          </button>
        );
      })}
    </div>
  );
}
