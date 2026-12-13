import type { Metadata } from "next";

import { PricingShell } from "@/components/pricing/PricingShell";
import { PricingView } from "@/components/pricing/PricingView";
import { pricingPlans } from "@/lib/pricing";
import { socialImage } from "@/config/seo";
import { siteConfig } from "@/config/site";

const title = "Pricing and Plans";
const description =
  "Compare Drawsy AI Free, Pro at $6.90/month, Pro Cloud at $11.99/month and custom Enterprise plans. See annual pricing, cloud storage and collaboration features.";
const preview = {
  title: `${siteConfig.name} ${title}`,
  description,
  images: [socialImage],
};

export const metadata: Metadata = {
  alternates: { canonical: "/pricing" },
  title,
  description,
  openGraph: { ...preview, type: "website", url: "/pricing", siteName: siteConfig.name },
  twitter: { ...preview, card: "summary_large_image", site: siteConfig.social.twitter },
  robots: { index: true, follow: true },
};

const catalog = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: preview.title,
  url: new URL("/pricing", siteConfig.url).href,
  itemListElement: pricingPlans.map((plan) => ({
    "@type": "Offer",
    name: plan.name,
    description: plan.subtitle,
    ...(plan.id === "enterprise" ? {} : {
      priceSpecification: (plan.id === "free" ? ["monthly"] as const : ["monthly", "yearly"] as const)
        .map((period) => ({
          "@type": "UnitPriceSpecification",
          priceCurrency: "USD",
          price: plan.price[period].replace(/^\$/, ""),
          ...(plan.id === "free" ? {} : { billingDuration: period === "monthly" ? "P1M" : "P1Y" }),
        })),
    }),
  })),
};

export default function PricingPage() {
  return (
    <PricingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalog).replace(/</g, "\\u003c") }}
      />
      <PricingView />
    </PricingShell>
  );
}
