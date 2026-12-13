"use client";

import { Suspense } from "react";
import { authMessages } from "@/config/auth-messages";
import { analyticsEvents } from "@/lib/analytics/events";
import { useAuthFlow } from "./useAuthFlow";
import { AuthDivider } from "./AuthDivider";
import { EmailSignupForm } from "./EmailSignupForm";
import { GoogleButton } from "./GoogleButton";
import { TrackView } from "./TrackView";
import { TwitterButton } from "./TwitterButton";
import { VerifyEmailPanel } from "./VerifyEmailPanel";

function SignupViewInner() {
  const {
    returnTo, initialEmail, createHandoff, busy, redirecting,
    error, setError, verification, setVerification, handleSuccess,
  } = useAuthFlow();

  if (verification) {
    return (
      <VerifyEmailPanel
        email={verification.email ?? ""}
        deliveryFailed={verification.deliveryFailed}
        createCanvasHandoff={createHandoff}
        onVerified={handleSuccess}
        onUseDifferentEmail={() => setVerification(null)}
      />
    );
  }

  return (
    <>
      <TrackView event={analyticsEvents.signup_viewed} />

      <h1 className="auth-title">Start seeing it <span>differently.</span></h1>
      <p className="auth-subtitle">
        Create your Drawsy AI account and turn information into visual
        understanding.
      </p>

      {redirecting ? (
        <p className="auth-subtitle" role="status" aria-live="polite">
          {authMessages.redirecting}
        </p>
      ) : null}

      {error ? (
        <p className="mb-3 text-sm font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : null}

      <div className="auth-google-wrap">
        <GoogleButton
          intent="signup"
          createCanvasHandoff={createHandoff}
          disabled={busy}
          onSuccess={handleSuccess}
          onError={setError}
        />
        <TwitterButton
          intent="signup"
          createCanvasHandoff={createHandoff}
          disabled={busy}
          onSuccess={handleSuccess}
          onError={setError}
        />
      </div>

      <AuthDivider />
      <EmailSignupForm
        initialEmail={initialEmail}
        returnTo={returnTo}
        disabled={busy}
        onSuccess={handleSuccess}
        onError={setError}
      />
    </>
  );
}

export function SignupView() {
  return (
    <Suspense fallback={<p className="auth-subtitle">Loading…</p>}>
      <SignupViewInner />
    </Suspense>
  );
}
