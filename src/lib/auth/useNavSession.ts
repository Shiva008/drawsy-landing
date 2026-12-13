"use client";

import { useSyncExternalStore } from "react";
import { onIdTokenChanged } from "firebase/auth";
import { getDrawsyAuth } from "./firebase";

// Cache only the UI state between route changes. Firebase owns persistence.
let signedIn = false;
const listeners = new Set<() => void>();
let unsubscribe: (() => void) | undefined;
let revision = 0;

function publish(next: boolean) {
  if (signedIn === next) return;
  signedIn = next;
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  if (!unsubscribe) {
    try {
      const auth = getDrawsyAuth();
      unsubscribe = onIdTokenChanged(auth, async (user) => {
        const current = ++revision;
        if (!user) return publish(false);
        try {
          const { claims } = await user.getIdTokenResult();
          // A provider credential alone is not a completed Drawsy AI login.
          if (current === revision && auth.currentUser === user) {
            publish(typeof claims.drawsySessionId === "string" && !!claims.drawsySessionId);
          }
        } catch {
          if (current === revision) publish(false);
        }
      });
    } catch {
      publish(false);
    }
  }
  return () => {
    listeners.delete(notify);
    if (!listeners.size) {
      revision++;
      unsubscribe?.();
      unsubscribe = undefined;
    }
  };
}

export function useNavSession() {
  return useSyncExternalStore(subscribe, () => signedIn, () => false);
}
