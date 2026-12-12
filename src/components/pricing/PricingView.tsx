"use client";

import { PlanPicker } from "@/components/marketing/PlansSection";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import {
  isProEntitlement,
  useBillingEntitlement,
  viewingMatchesCadence,
} from "@/lib/billing/useBillingEntitlement";
import {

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

// Preserve bookmarks from earlier pricing checkouts.
function BillingQuery({ onChange }: { onChange: (period: BillingPeriod) => void }) {
  const params = useSearchParams();
  useEffect(() => {
    if (params.has("billing")) {
      window.location.replace("/checkout?" + params.toString());
      return;
    }
    onChange(params.get("period") === "yearly" || params.get("cadence") === "annual" ? "yearly" : "monthly");
  }, [params, onChange]);
  return null;
}

export function PricingView() {
  const [billing, setBilling] = useState<BillingPeriod>("monthly");
  const entitlement = useBillingEntitlement();
  const paid = isProEntitlement(entitlement);
  const current = paid && entitlement.active && (!entitlement.cadence || viewingMatchesCadence(entitlement, billing));

  return (
    <>
      <Suspense fallback={null}>
        <BillingQuery onChange={setBilling} />
      </Suspense>
      <PlanPicker
        period={billing}
        setPeriod={setBilling}
        activePlan={paid ? entitlement.plan : undefined}
        proAction={paid ? {
          label: current ? "Open Drawsy" : "View subscription in Drawsy",
          href: "/login",
          variant: "outline",
          busy: false,
          current,
        } : undefined}
        pricingPage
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
