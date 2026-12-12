import { createHash } from "node:crypto";

// Bind the reviewed price to the same billing session at subscription creation.
// A different tab can replace the shared HttpOnly cookie between those steps.
export const checkoutSessionTag = (token: string) =>
  createHash("sha256").update(token).digest("base64url");

const getBackendUrl = () => {
  const value = process.env.DRAWSY_BACKEND_URL?.trim();
  if (!value) return null;
  return value.replace(/\/$/, "");
};

const unavailable = () =>
  Response.json(
    { error: "backend_unavailable" },
    { status: 503, headers: { "cache-control": "no-store" } },
  );

export const billingBackend = async (path: string, init?: RequestInit) => {
  const base = getBackendUrl();
  if (!base) return unavailable();
  try {
    return await fetch(`${base}${path}`, { ...init, cache: "no-store" });
  } catch {
    return unavailable();
  }
};

export const billingSessionCookie = "drawsy_billing_session";

export const assertSameOrigin = (request: Request) => {
  const origin = request.headers.get("origin");
  return Boolean(origin) && origin === new URL(request.url).origin;
};

/** For cookie-authenticated GETs: reject cross-origin when Origin is present. */
export const assertSameOriginIfPresent = (request: Request) => {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  return origin === new URL(request.url).origin;
};
