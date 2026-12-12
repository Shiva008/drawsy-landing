import type { Metadata } from "next";

import { BillingCheckout } from "@/components/account/BillingCheckout";
import { PricingShell } from "@/components/pricing/PricingShell";
import { PricingView } from "@/components/pricing/PricingView";
import { siteConfig } from "@/config/site";

const title = "Pricing and Plans";
const description =
  "Compare Drawsy AI Free, Pro at $6.90/month, Pro 2 at $11.99/month and custom Enterprise plans. See annual pricing, cloud storage and collaboration features.";
const preview = {
  title: `${siteConfig.name} ${title}`,
  description,
  images: [{
    url: process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}/preview_drawsy.png`
      : "/og.jpg",
    alt: "Drawsy AI collaborative canvas",
  }],
};

export const metadata: Metadata = {
  alternates: { canonical: "/pricing" },
  title,
  description,
  openGraph: { ...preview, type: "website", url: "/pricing", siteName: siteConfig.name },
  twitter: { ...preview, card: "summary_large_image", site: siteConfig.social.twitter },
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
