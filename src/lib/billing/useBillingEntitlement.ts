"use client";

import { useEffect, useReducer, useState } from "react";
import { onIdTokenChanged } from "firebase/auth";
import { clearRevokedSession } from "@/lib/auth/logout";
import { getDrawsyAuth } from "@/lib/auth/firebase";
import { useAccountSessionSync } from "@/lib/auth/useAccountSessionSync";
import type { currentAccess } from "./entitlement";

type Access = ReturnType<typeof currentAccess>;

export function useBillingEntitlement() {
  const [plan, setPlan] = useState<Access["plan"] | "error" | "checking">("free");
  const [revision, refresh] = useReducer((n: number) => n + 1, 0);
  useAccountSessionSync({
    onRevoked: () => setPlan("free"),
    onEntitlementChanged: refresh,
    redirectToLogin: false,
  });

  useEffect(() => {
    let auth: ReturnType<typeof getDrawsyAuth>;
    try {
      auth = getDrawsyAuth();
    } catch {
      return;
    }

    let controller: AbortController | undefined;
    let timer: number | undefined;
    const cancel = () => {
      controller?.abort();
      window.clearTimeout(timer);
    };
    const unsubscribe = onIdTokenChanged(auth, async (user) => {
      cancel();
      if (!user) return setPlan("free");
      setPlan("checking");
      controller = new AbortController();
      const { signal } = controller;
      try {
        const { token, claims } = await user.getIdTokenResult();
        if (signal.aborted || user !== auth.currentUser) return;
        if (!claims.drawsySessionId) return setPlan("free");
        const response = await fetch("/api/billing/entitlement", {
          method: "POST",
          cache: "no-store",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ idToken: token }),
          signal,
        });
        if (signal.aborted || user !== auth.currentUser) return;
        if (response.status === 401) {
          await clearRevokedSession();
          return;
        }
        if (!response.ok) throw new Error("Plan check failed");
        const access: Access = await response.json();
        if (signal.aborted || user !== auth.currentUser) return;
        setPlan(access.plan);
        if (access.expiresAt != null) {
          // Recheck at expiry or after a day, within the browser timer limit.
          timer = window.setTimeout(refresh, Math.min(86400000, Math.max(1000, access.expiresAt - Date.now())));
        }
      } catch {
        if (!signal.aborted && user === auth.currentUser) setPlan("error");
      }
    });

    const onShow = (event: PageTransitionEvent) => {
      if (event.persisted) refresh();
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") refresh();
    };
    window.addEventListener("pageshow", onShow);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      unsubscribe();
      cancel();
      window.removeEventListener("pageshow", onShow);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [revision]);

  return { plan, refresh };
}
