"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

function readReturnQuery() {
  const value = new URLSearchParams(window.location.search).get("returnTo");
  return value ? "?" + new URLSearchParams({ returnTo: value }) : "";
}

function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  return () => window.removeEventListener("popstate", notify);
}

// Carry only the destination, never an email action code, between auth pages.
export function useAuthReturn() {
  usePathname();
  return useSyncExternalStore(subscribe, readReturnQuery, () => "");
}
