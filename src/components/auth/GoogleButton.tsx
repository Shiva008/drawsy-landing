"use client";

import { useState } from "react";
import { authConfig } from "@/config/auth";
import { authMessages } from "@/config/auth-messages";
import { analyticsEvents, track } from "@/lib/analytics/events";
import {
  isCancelledAuthError,
  signInWithGoogle,
  type DrawsyAuthResult,
} from "@/lib/auth/google";

type GoogleButtonProps = {
  intent?: "login" | "signup";
  createCanvasHandoff: boolean;
  disabled?: boolean;
  onSuccess: (result: DrawsyAuthResult) => void;
  onError?: (message: string) => void;
};

export function GoogleButton({
  intent = "login",
  createCanvasHandoff,
  disabled,
  onSuccess,
  onError,
}: GoogleButtonProps) {
  const [loading, setLoading] = useState(false);

  if (!authConfig.providers.google) return null;

  async function handleClick() {
    if (loading || disabled) return;
    track(
      intent === "signup"
        ? analyticsEvents.google_signup_started
        : analyticsEvents.google_login_started,
    );
    setLoading(true);
    onError?.("");
    try {
      onSuccess(await signInWithGoogle({ createCanvasHandoff }));
    } catch (error) {
      if (isCancelledAuthError(error)) {
        setLoading(false);
        return;
      }
      const message =
        error instanceof Error &&
        error.message.includes("not configured")
          ? authMessages.firebaseNotConfigured
          : "Couldn't sign you in with Google. Please try again.";
      onError?.(message);
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled || loading}
      aria-busy={loading}
      className="btn-drawsy-google"
    >
      <GoogleIcon />
      <span>{loading ? "Connecting…" : <><span className="provider-prefix">Continue with </span>Google</>}</span>
    </button>
  );
}

function GoogleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 48 48" aria-hidden>
      <path
        fill="#FFC107"
        d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917Z"
      />
      <path
        fill="#FF3D00"
        d="m6.306 14.691 6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691Z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44Z"
      />
      <path
        fill="#1976D2"
        d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917Z"
      />
    </svg>
  );
}
