import type { Metadata } from "next";
import { SessionBridge } from "@/components/auth/SessionBridge";

// Outside the auth layout, so it needs its own noindex. This URL only hands a session to the canvas.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AuthSessionBridgePage() {
  return <SessionBridge />;
}
