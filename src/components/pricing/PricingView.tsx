"use client";

import { PlanPicker } from "@/components/marketing/PlansSection";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import {
  isProEntitlement,
  useBillingEntitlement,
  viewingMatchesCadence,
  type BillingEntitlementState,
} from "@/lib/billing/useBillingEntitlement";
import {
  checkoutHref,
  compareRows,
  pricingPlans,
  pricingTrust,
  type BillingPeriod,
} from "@/lib/pricing";

const trustIcons = [
  "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM2 10h20M6 15h4",
  "M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9ZM12 7v5l3 2",
  "M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5ZM8.5 12l2.5 2.5 5-5",
  "M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM16 4a3.5 3.5 0 0 1 0 7M18 14a5 5 0 0 1 4 5v2",
];

function proCta(entitlement: BillingEntitlementState, billing: BillingPeriod) {
  if (entitlement.status === "loading") {
    return {
      label: "Checking plan…",
      href: checkoutHref("pro", billing),
      variant: "primary" as const,
      busy: true,
      current: false,
    };
  }
  if (isProEntitlement(entitlement)) {
    const sameCadence = viewingMatchesCadence(entitlement, billing);
    const cadenceLabel =
      entitlement.cadence === "annual"
        ? "yearly"
        : entitlement.cadence === "monthly"
          ? "monthly"
          : null;
    const viewingYearly = billing === "yearly";
    const onMonthly = entitlement.cadence === "monthly";
    const onYearly = entitlement.cadence === "annual";

    // Same cadence you're on — Current / finish setup (never a second checkout).
    if (sameCadence) {
      if (entitlement.pending && !entitlement.active) {
        return {
          label: "Finish setup · Billing",
          href: "/billing",
          variant: "outline" as const,
          busy: false,
          current: true,
        };
      }
      return {
        label: entitlement.cancelAtCycleEnd
          ? "Manage billing"
          : "Current plan · Manage",
        href: "/billing",
        variant: "outline" as const,
        busy: false,
        current: true,
      };
    }

    // Monthly → viewing yearly: offer switch (like Notion/Linear), not "Current".
    // Landing has no change-plan API yet — route to billing with intent.
    if (onMonthly && viewingYearly) {
      return {
        label: "Switch to yearly",
        href: "/billing?intent=switch-yearly",
        variant: "primary" as const,
        busy: false,
        current: false,
      };
    }

    // Yearly → viewing monthly: no self-serve downgrade on pricing.
    if (onYearly && !viewingYearly) {
      return {
        label: "On yearly · Manage",
        href: "/billing",
        variant: "outline" as const,
        busy: false,
        current: false,
      };
    }

    return {
      label: cadenceLabel ? `On ${cadenceLabel} · Manage` : "Manage billing",
      href: "/billing",
      variant: "outline" as const,
      busy: false,
      current: false,
    };
  }
  return {
    label: "Start Pro",
    href: checkoutHref("pro", billing),
    variant: "primary" as const,
    busy: false,
    current: false,
  };
}

function proSubtitle(entitlement: BillingEntitlementState, billing: BillingPeriod) {
  if (!isProEntitlement(entitlement)) return undefined;
  const cadenceLabel =
    entitlement.cadence === "annual"
      ? "yearly"
      : entitlement.cadence === "monthly"
        ? "monthly"
        : null;
  const sameCadence = viewingMatchesCadence(entitlement, billing);
  if (entitlement.pending && !entitlement.active) {
    if (sameCadence) {
      return cadenceLabel
        ? `Pro ${cadenceLabel} checkout is pending.`
        : "Pro checkout is pending.";
    }
    if (entitlement.cadence === "monthly" && billing === "yearly") {
      return "Save more on yearly — switch from billing.";
    }
    return cadenceLabel
      ? `You already started Pro ${cadenceLabel}.`
      : "You already started a Pro checkout.";
  }
  if (entitlement.cancelAtCycleEnd) {
    return "Your Pro plan — cancellation scheduled.";
  }
  if (sameCadence) {
    return cadenceLabel ? `Your active ${cadenceLabel} plan.` : "Your active plan.";
  }
  if (entitlement.cadence === "monthly" && billing === "yearly") {
    return "Get 2 months free with yearly billing.";
  }
  if (entitlement.cadence === "annual" && billing === "monthly") {
    return "You’re on yearly Pro — manage from billing.";
  }
  return cadenceLabel
    ? `You’re on Pro ${cadenceLabel}.`
    : "You already have Pro.";
}

// Only the optional checkout cadence needs the query string. The public
// plan grid and comparison must be present in the prerendered HTML.
function BillingQuery({ onChange }: { onChange: (period: BillingPeriod) => void }) {
  const cadence = useSearchParams().get("cadence");
  useEffect(() => {
    onChange(cadence === "annual" ? "yearly" : "monthly");
  }, [cadence, onChange]);
  return null;
}

export function PricingView() {
  const router = useRouter();
  const pathname = usePathname();
  const [billing, setBilling] = useState<BillingPeriod>("monthly");
  const entitlement = useBillingEntitlement();
  const proAction = proCta(entitlement, billing);

  const setBillingPeriod = (next: BillingPeriod) => {
    setBilling(next);
    const params = new URLSearchParams(window.location.search);
    if (params.get("billing") !== "ready") return;
    params.set("cadence", next === "monthly" ? "monthly" : "annual");
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <>
      <Suspense fallback={null}>
        <BillingQuery onChange={setBilling} />
      </Suspense>
      <PlanPicker
        period={billing}
        setPeriod={setBillingPeriod}
        proAction={{ ...proAction, subtitle: proSubtitle(entitlement, billing) }}
      />

      <section
        className="pricing-trust"
        aria-label="Why Drawsy"
        data-reveal
        data-reveal-stagger
      >
        {pricingTrust.map((item, index) => (
          <div key={item.title} className="pricing-trust-item" data-reveal-child>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
              <path d={trustIcons[index]} />
            </svg>
            <div>
              <p className="pricing-trust-title">{item.title}</p>
              <p className="pricing-trust-desc">{item.description}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="pricing-compare" id="compare" data-reveal>
        <div className="pricing-compare-head">
          <h2 className="pricing-compare-title"><span>Choose</span> what fits how you work</h2>
          <p className="pricing-lead">
            A quick look at what changes as you move from Free to Pro, Pro 2 and Enterprise.
          </p>
        </div>

        <p className="pricing-swipe">Swipe to compare all plans →</p>
        <div className="pricing-table-wrap" tabIndex={0} role="region" aria-label="Plan comparison">
          <table className="pricing-table">
            <caption className="sr-only">Compare Drawsy AI plan features</caption>
            <thead>
              <tr>
                <th scope="col">Features</th>
                {pricingPlans.map((plan) => (
                  <th
                    key={plan.id}
                    scope="col"
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row) => (
                <tr key={row.feature}>
                  <th scope="row">{row.feature}</th>
                  <td>{row.free}</td>
                  <td>{row.pro}</td>
                  <td>{row.pro2}</td>
                  <td>{row.enterprise}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <a href={siteConfig.appUrl} className="pricing-compare-cta landing-plans-cta is-primary">
          Start building free
        </a>
      </section>
    </>
  );
}
