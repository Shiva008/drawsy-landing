"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import pepro from "./hero-thumbs/pepro.webp";
import orders from "./hero-thumbs/order-visibility.webp";
import sketch from "./hero-thumbs/drawsy_sketch.webp";
import workflow from "./hero-thumbs/watchit_all_together.webp";
import edited from "./hero-thumbs/make_it_yours.webp";
import shared from "./hero-thumbs/colaboration.webp";

const DIAGRAMS = {
  g9: {
    title: "Pepro",
    thumb: pepro,
    label: "Pepro sequence diagram",
    src: "/assets/pepro.svg",
    width: 1585, height: 1115,
    alt: "Page request and response between the browser, Next.js, Rust API, SQLx and PostgreSQL, including a timeout after 30 seconds.",
  },
  g11: {
    title: "Order Visibility",
    thumb: orders,
    label: "Order visibility workflow",
    src: "/assets/order-visibility.svg",
    width: 1363, height: 1827,
    alt: "Flowchart showing how rework, costs and quality control checks determine which orders are visible.",
  },
} as const;

/** Figma hero viewfinders with interactive depth-of-field focus pull. */
const SHOTS = [
  { id: "g9", className: "is-g9", ...DIAGRAMS.g9 },
  { id: "g12", className: "is-g12", label: "Canvas sketch", thumb: sketch, src: "/drawsy_sketch.png" },
  { id: "g7", className: "is-g7", label: "Generated workflow", thumb: workflow, src: "/watchit_all_together.png" },
  { id: "g11", className: "is-g11", ...DIAGRAMS.g11 },
  { id: "g13", className: "is-g13", label: "Edited diagram", thumb: edited, src: "/make_it_yours.png" },
  { id: "g8", className: "is-g8", label: "Shared canvas", thumb: shared, src: "/colaboration.png" },
] as const;

type ShotId = (typeof SHOTS)[number]["id"];

const EDGES = ["left", "right", "top", "bottom"] as const;

export function HeroFloatingFrames() {
  const preview = useRef<HTMLDialogElement>(null);
  const [diagram, setDiagram] = useState<(typeof DIAGRAMS)[keyof typeof DIAGRAMS] | null>(null);
  useEffect(() => {
    if (diagram) preview.current?.showModal();
  }, [diagram]);
  const [focusedShot, setFocusedShot] = useState<ShotId | null>(null);
  const [failedThumbs, setFailedThumbs] = useState<Partial<Record<ShotId, boolean>>>({});
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    if (interactive) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Only stagger the frames on a fresh home load. On internal navigation
    // the intro is absent and the frames can be visible immediately.
    const delay = reduce || !document.querySelector(".site-intro[data-pending]") ? 0 : 1400;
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
        const hasPreview = "title" in shot;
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
            aria-haspopup={hasPreview ? "dialog" : undefined}
            aria-pressed={hasPreview ? undefined : isFocused}
            aria-label={
              hasPreview ? `Preview ${shot.label}` : isFocused
                ? `${shot.label} (in focus — click to reset)`
                : `Focus ${shot.label}`
            }
            onClick={() => {
              if (!hasPreview) return handleToggle(shot.id);
              setFocusedShot(null);
              setDiagram(shot);
            }}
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
              {!failedThumbs[shot.id] && (
                <Image
                  src={shot.thumb}
                  alt={shot.label}
                  fill
                  unoptimized
                  loading="eager"
                  placeholder="blur"
                  onError={() => setFailedThumbs(prev => ({ ...prev, [shot.id]: true }))}
                />
              )}
              {/* Keep the thumbnail painted until the requested detail is ready. */}
              {(isFocused || failedThumbs[shot.id]) && (
                <Image
                  src={shot.src}
                  alt=""
                  fill
                  loading="eager"
                  quality={90}
                  sizes={shot.id === "g12" || shot.id === "g13" ? "340px" : "480px"}
                  onError={event => { event.currentTarget.hidden = true; }}
                />
              )}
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
      <dialog
        ref={preview}
        className="hero-diagram-preview"
        aria-label={diagram?.label}
        style={{ width: diagram ? `min(94vw, 1440px, calc((96dvh - 86px) * ${diagram.width / diagram.height} + 34px))` : undefined }}
        data-lenis-prevent=""
        onClick={event => {
          if (event.target === event.currentTarget) preview.current?.close();
        }}
        onClose={() => setDiagram(null)}
      >
        <div className="hero-diagram-toolbar">
          <strong>{diagram?.title}</strong>
          <button type="button" aria-label="Close preview" onClick={() => preview.current?.close()}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="hero-diagram-paper">
          {diagram && (
            <Image
              src={diagram.src}
              width={diagram.width}
              height={diagram.height}
              unoptimized
              loading="eager"
              alt={diagram.alt}
              style={{ background: `center / contain no-repeat url("${diagram.thumb.src}")` }}
            />
          )}
        </div>
      </dialog>
    </div>
  );
}
