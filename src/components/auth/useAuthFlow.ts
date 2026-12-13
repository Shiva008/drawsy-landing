"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { requestCanvasAuthHandoff } from "@/lib/auth/canvasHandoff";
import { getDrawsyAuth } from "@/lib/auth/firebase";
import { getAuthErrorMessage } from "@/lib/auth/errors";
import {
  completeProviderSignIn,
  exchangeDrawsyAuthHandoff,
  type DrawsyAuthResult,
} from "@/lib/auth/google";
import { completeAuthRedirect, destinationIsCanvas } from "@/lib/auth/redirect";
import { readPrefillEmail } from "@/lib/auth/email-query";

export function useAuthFlow() {
  const params = useSearchParams();
  const returnTo = params.get("returnTo");
  const createHandoff = destinationIsCanvas(returnTo);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [redirecting, setRedirecting] = useState(false);
  const [verification, setVerification] = useState<DrawsyAuthResult | null>(null);

  const handleSuccess = useCallback((result: DrawsyAuthResult) => {
    if (result.verificationRequired) {
      setVerification(result);
      setError(null);
      return;
    }
    setRedirecting(true);
    completeAuthRedirect(result, returnTo);
  }, [returnTo]);

  useEffect(() => {
    let active = true;
    async function resume() {
      try {
        const auth = getDrawsyAuth();
        await auth.authStateReady();
        if (!active) return;
        if (auth.currentUser) {
          const result = await completeProviderSignIn(auth.currentUser, createHandoff);
          if (active) handleSuccess(result);
          return;
        }
        // Only account deep links need to check the other origin.
        if (returnTo && !createHandoff &&
          /^\/(billing|checkout|pricing)(\/|$)/.test(new URL(returnTo, location.origin).pathname)) {
          const code = await requestCanvasAuthHandoff();
          if (!active || !code || auth.currentUser) return;
          await exchangeDrawsyAuthHandoff(code);
          if (active) handleSuccess({});
        }
      } catch (err) {
        if (active) setError(getAuthErrorMessage(err));
      } finally {
        if (active) setChecking(false);
      }
    }
    void resume();
    return () => { active = false; };
  }, [createHandoff, handleSuccess, returnTo]);

  return {
    returnTo, initialEmail: readPrefillEmail(params), createHandoff,
    error, setError, redirecting, handleSuccess, verification, setVerification,
    busy: checking || redirecting,
  };
}
