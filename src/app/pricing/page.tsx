import type { Metadata } from "next";

import { BillingCheckout } from "@/components/account/BillingCheckout";
import { PricingShell } from "@/components/pricing/PricingShell";
import { PricingView } from "@/components/pricing/PricingView";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Pricing — ${siteConfig.shortName} Free, Pro, Pro 2 and Enterprise`,
  description:
    "Compare Drawsy Free, Pro at $6.90/month, Pro 2 at $11.99/month, and custom Enterprise plans.",
  robots: { index: true, follow: true },
};

export default function PricingPage() {
  return (
    <PricingShell>
      <BillingCheckout />
      <PricingView />
    </PricingShell>
  );
}
