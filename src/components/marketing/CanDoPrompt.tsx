"use client";

import type { CSSProperties } from "react";

const PROMPT_DISPLAY =
  "Draw me a detailed visual workflow of how an LLM works, taking citation from “attention is all you need research paper”";

type CanDoPromptProps = {
  typed: string;
  typing: boolean;
  clicked: boolean;
  style?: CSSProperties;
};

/** Prompt card UI; motion is driven by CanDoSection scroll scrub. */
export function CanDoPrompt({ typed, typing, clicked, style }: CanDoPromptProps) {
  const label =
    typed.length >= PROMPT_DISPLAY.length * 0.95 ? PROMPT_DISPLAY : undefined;

  return (
    <div className="landing-cando-prompt" style={style} aria-label={label}>
      <span className="landing-cando-ring" aria-hidden />
      <p className="landing-cando-prompt-text" aria-live="polite">
        {typed}
        {typing ? <span className="landing-cando-caret" aria-hidden /> : null}
      </p>
      <button
        type="button"
        className={`landing-cando-send${clicked ? " is-clicked" : ""}`}
        aria-label="Send"
      >
        <svg
          className="landing-cando-arrow"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
        >
          <path
            d="M12 19V5.5"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M6 11L12 5L18 11"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}

export const CANDO_PROMPT = PROMPT_DISPLAY;