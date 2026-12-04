"use client";

const PROMPT_DISPLAY =
  "Draw me a detailed visual workflow of how an LLM works, taking citation from “attention is all you need research paper”";

/** Prompt card UI. CanDoSection writes text, caret, and motion straight to the DOM. */
export function CanDoPrompt() {
  return (
    <div className="landing-cando-prompt" aria-label={PROMPT_DISPLAY}>
      <span className="landing-cando-prompt-origin-mark" aria-hidden>
        ?
      </span>
      <p className="landing-cando-prompt-text" aria-live="polite">
        <span className="landing-cando-prompt-typed">{PROMPT_DISPLAY}</span>
        <span className="landing-cando-caret" aria-hidden />
      </p>
      <button
        type="button"
        className="landing-cando-send"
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
