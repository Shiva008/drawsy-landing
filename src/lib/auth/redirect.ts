"use client";

import {
  canonicalizeCanvasUrl,
  isDrawsyCanvasOrigin,
} from "@/config/site";
import { getDrawsyCanvasOrigin } from "./canvasHandoff";
import type { DrawsyAuthResult } from "./google";

export function resolveAuthDestination(returnTo: string | null) {
  const canvasOrigin = getDrawsyCanvasOrigin();
  let destination = canonicalizeCanvasUrl(canvasOrigin);

  if (returnTo) {
    try {
      const candidate = canonicalizeCanvasUrl(
        new URL(returnTo, window.location.origin),
      );
      if (
        candidate.origin === new URL(canvasOrigin).origin ||
        (candidate.origin === window.location.origin &&
          !/^\/(login|signup|forgot-password|reset-password|profile|auth|api)(\/|$)/i.test(candidate.pathname)) ||
        isDrawsyCanvasOrigin(candidate.origin)
      ) {
        if (["http:", "https:"].includes(candidate.protocol) && !candidate.username && !candidate.password) {
          if (candidate.origin !== window.location.origin || !/^\/billing\/?$/.test(candidate.pathname)) {
            destination = candidate;
          }
        }
      }
    } catch {
      destination = canonicalizeCanvasUrl(canvasOrigin);
    }
  }

  return { canvasOrigin, destination };
}

export function destinationIsCanvas(returnTo: string | null) {
  if (typeof window === "undefined") return true;
  const { destination, canvasOrigin } = resolveAuthDestination(returnTo);
  return destination.origin === canvasOrigin || isDrawsyCanvasOrigin(destination.origin);
}

export function completeAuthRedirect(result: DrawsyAuthResult, returnTo: string | null) {
  const { canvasOrigin, destination } = resolveAuthDestination(returnTo);
  if (
    (destination.origin === canvasOrigin || isDrawsyCanvasOrigin(destination.origin)) &&
    result.handoffCode
  ) {
    destination.searchParams.set("drawsy_auth_handoff", result.handoffCode);
  }
  window.location.replace(destination.toString());
}
