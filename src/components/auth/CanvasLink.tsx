"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type ComponentProps } from "react";
import { siteConfig } from "@/config/site";
import { useNavSession } from "@/lib/auth/useNavSession";
import { getDrawsyAuth } from "@/lib/auth/firebase";
import { getDrawsyCanvasOrigin } from "@/lib/auth/canvasHandoff";
import { completeProviderSignIn } from "@/lib/auth/google";

// The href is the signed-out destination. Keep the single-use code out of
// rendered markup and request it only on a deliberate same-tab click.
export function CanvasLink({ href, children, onClick, ...props }: ComponentProps<typeof Link>) {
  const signedIn = useNavSession();
  const router = useRouter();
  const opening = useRef(false);
  const [busy, setBusy] = useState(false);

  return (
    <Link
      {...props}
      href={signedIn ? siteConfig.appUrl : href}
      aria-busy={busy || undefined}
      onClick={async event => {
        onClick?.(event);
        if (!signedIn || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (opening.current) return;
        opening.current = true;
        setBusy(true);
        try {
          const auth = getDrawsyAuth();
          const user = auth.currentUser;
          if (user) {
            const { handoffCode } = await completeProviderSignIn(user, true);
            if (handoffCode && auth.currentUser === user) {
              const target = new URL(getDrawsyCanvasOrigin());
              target.searchParams.set("drawsy_auth_handoff", handoffCode);
              window.location.assign(target.href);
              return;
            }
          }
        } catch {
          // Login can recover an expired session or show a provider error.
        } finally {
          opening.current = false;
          setBusy(false);
        }
        router.push("/login");
      }}
    >
      {children}
    </Link>
  );
}
