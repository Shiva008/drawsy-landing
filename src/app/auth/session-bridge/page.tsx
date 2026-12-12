import { SessionBridge } from "@/components/auth/SessionBridge";

export const metadata = { robots: { index: false, follow: false } };

export default function AuthSessionBridgePage() {
  return <SessionBridge />;
}
