"use client";

const PROMPT_DISPLAY = "Surprise me with what you can create!";

/** Prompt card UI. CanDoSection writes text, caret, and motion straight to the DOM. */
export function CanDoPrompt() {
  return (
    <div className="landing-cando-prompt">
      <span className="landing-cando-prompt-origin-mark" aria-hidden>
        ?
      </span>
      <span className="sr-only">{PROMPT_DISPLAY}</span>
      <p className="landing-cando-prompt-text" aria-hidden="true">
        <span className="landing-cando-prompt-typed">{PROMPT_DISPLAY}</span>
        <span className="landing-cando-caret" aria-hidden />
      </p>
      <a
        href="#clarity"
        className="landing-cando-send"
        aria-label="Explore Drawsy AI diagram examples"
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
      </a>
    </div>
  );
}

export const CANDO_PROMPT = PROMPT_DISPLAY;
