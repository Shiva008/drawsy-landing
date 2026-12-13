import { getApp, getApps, initializeApp } from "firebase/app";
import { browserLocalPersistence, browserSessionPersistence, indexedDBLocalPersistence, initializeAuth } from "firebase/auth";

const firebaseConfig = () => {
  const raw = process.env.NEXT_PUBLIC_DRAWSY_FIREBASE_CONFIG;
  if (!raw) {
    throw new Error("Drawsy AI authentication is not configured.");
  }
  try {
    return JSON.parse(raw) as Record<string, string>;
  } catch {
    throw new Error("Drawsy AI authentication configuration is invalid.");
  }
};

export const getDrawsyAuth = () => {
  const app = getApps().length ? getApp() : initializeApp(firebaseConfig());
  // Preserve the browser persistence order while deferring the provider iframe
  // until someone actually opens Google or X sign-in.
  return initializeAuth(app, {
    persistence: [indexedDBLocalPersistence, browserLocalPersistence, browserSessionPersistence],
  });
};
